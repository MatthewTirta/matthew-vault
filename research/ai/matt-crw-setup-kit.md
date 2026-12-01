---
type: reference
status: active
updated: 2026-12-01
claude_project: AI Research
tags: [ai, scraping, script, powershell, vercel]
---
# matt-crw setup kit (setup-scraping.ps1 + Dockerfile)

Built 26 Nov 2026 in [Pengganti Firecrawl gratis](https://claude.ai/chat/8c139278-50fd-41b7-9e2b-a9f5722fbca0). Context + test results: [[2026-11-26-scraper-evaluation]].

## How to run
```powershell
# PC 1 (deploys crw to Vercel, makes the API key, starts Crawl4AI, registers MCPs)
cd Downloads
powershell -ExecutionPolicy Bypass -File .\setup-scraping.ps1

# PC 2 (reuse the key printed on PC 1)
powershell -ExecutionPolicy Bypass -File .\setup-scraping.ps1 -SkipDeploy -Key <key dari PC pertama>
```
- API key is generated at runtime and printed once. Store it in the password manager — never in this vault.
- No Docker Desktop → Crawl4AI layer is skipped, rest still works.
- Script was never executed by Claude (workspace had no PowerShell). Status 1 Dec 2026: not run yet.
- After running: tell Claude "done" → check build log + endpoint via Vercel, update default scraping preference.

## setup-scraping.ps1 (final version)
```powershell
# setup-scraping.ps1 — Matt's layered scraping stack for Claude Code (Windows)
#   Layer 1: WebSearch/WebFetch bawaan Claude (sudah ada, nggak perlu install)
#   Layer 2: crw di Vercel (scrape/crawl/map + MCP, bisa dari mana aja)
#   Layer 3: Crawl4AI lokal via Docker (backup untuk SPA berat, contoh: Tokopedia)
#   Layer 4: Firecrawl connector (search, Alexandria, papers) — sudah connect
#
# PC pertama : powershell -ExecutionPolicy Bypass -File .\setup-scraping.ps1
# PC kedua   : powershell -ExecutionPolicy Bypass -File .\setup-scraping.ps1 -SkipDeploy -Key <key dari PC pertama>

param(
  [string]$Key = "",
  [switch]$SkipDeploy,
  [string]$Project = "matt-crw",
  [string]$Scope = "matthewtirtas-projects"
)
# "Continue", not "Stop": Windows PowerShell 5.1 turns native stderr (npx/vercel/docker
# progress output) into terminating errors under "Stop". Failures are checked via $LASTEXITCODE.
$ErrorActionPreference = "Continue"

function Has($cmd) { [bool](Get-Command $cmd -ErrorAction SilentlyContinue) }
function Step($msg) { Write-Host "`n==> $msg" -ForegroundColor Cyan }
function Fail($msg) { Write-Host "  x $msg" -ForegroundColor Red }
function Ok($msg) { Write-Host "  v $msg" -ForegroundColor Green }

$Url = "https://$Project.vercel.app"
$Dir = Join-Path $HOME $Project

# ---------------------------------------------------------------- Layer 2: crw on Vercel
if (-not $SkipDeploy) {
  Step "Deploy crw ke Vercel ($Project)"
  if (-not (Has "npx")) { Fail "Node.js/npx belum ada. Install Node LTS dulu: https://nodejs.org"; exit 1 }

  New-Item -ItemType Directory -Force -Path $Dir | Out-Null
  $dockerfile = @'
# crw (fastCRW) + headless Chromium for JS pages, as one Vercel container function.
FROM ghcr.io/fastcrw/crw:0.49.1

RUN apt-get update \
 && apt-get install -y --no-install-recommends chromium fonts-liberation \
 && rm -rf /var/lib/apt/lists/*

ENV PORT=3000 \
    CRW_SERVER__HOST=0.0.0.0 \
    CRW_SERVER__PORT=3000 \
    CRW_RENDERER__MODE=chrome \
    CRW_RENDERER__CHROME__WS_URL=ws://127.0.0.1:9223/ \
    CRW_MCP__HIDE_CREDITS=true \
    RUST_LOG=info

EXPOSE 3000

# CRW_AUTH__API_KEYS comes from the Vercel project env (sensitive), never from this file.
CMD ["sh", "-c", "chromium --headless=new --no-sandbox --disable-gpu --disable-dev-shm-usage --remote-debugging-address=127.0.0.1 --remote-debugging-port=9223 --user-data-dir=/tmp/chrome about:blank >/tmp/chrome.log 2>&1 & sleep 1; exec crw-server"]
'@
  # LF line endings: the container runs Linux
  [IO.File]::WriteAllText((Join-Path $Dir "Dockerfile"), ($dockerfile -replace "`r`n", "`n"))
  Ok "Dockerfile ditulis di $Dir"

  if (-not $Key) {
    $bytes = New-Object byte[] 32
    [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
    $Key = "crw_" + ([Convert]::ToBase64String($bytes) -replace '[+/=]', '')
    Ok "API key baru dibuat"
  }

  Push-Location $Dir
  try {
    npx --yes vercel@latest whoami 2>$null | Out-Null
    if ($LASTEXITCODE -ne 0) { npx --yes vercel@latest login }

    npx --yes vercel@latest link --yes --project $Project --scope $Scope
    if ($LASTEXITCODE -ne 0) { throw "vercel link gagal" }

    $Key | npx --yes vercel@latest env add CRW_AUTH__API_KEYS production --sensitive --force --scope $Scope
    if ($LASTEXITCODE -ne 0) { throw "vercel env add gagal" }
    Ok "API key disimpan sebagai env sensitive di Vercel"

    npx --yes vercel@latest deploy --prod --yes --scope $Scope
    if ($LASTEXITCODE -ne 0) { throw "vercel deploy gagal (cek build log di dashboard)" }
    Ok "Deploy selesai"
  } finally { Pop-Location }
}

if (-not $Key) { Fail "Butuh -Key (ambil dari output PC pertama)"; exit 1 }

# ---------------------------------------------------------------- smoke test crw
Step "Tes crw di $Url"
$headers = @{ Authorization = "Bearer $Key"; "Content-Type" = "application/json" }
$crwOk = $false
foreach ($i in 1..3) {
  try {
    $r = Invoke-RestMethod -Method Post -Uri "$Url/v1/scrape" -Headers $headers -TimeoutSec 120 `
         -Body '{"url":"https://www.atlassian.com/software/jira/pricing","formats":["markdown"]}'
    if ($r.success) { Ok ("scrape OK, {0} karakter markdown" -f $r.data.markdown.Length); $crwOk = $true; break }
  } catch { Write-Host "  ... percobaan $i belum berhasil (cold start?), tunggu 10 detik"; Start-Sleep 10 }
}
if (-not $crwOk) { Fail "crw belum respon. Cek URL production di Vercel dashboard (bisa beda dari $Url)" }

# ---------------------------------------------------------------- Layer 3: Crawl4AI local
Step "Crawl4AI lokal (Docker)"
$c4Ok = $false
if (Has "docker") {
  docker info 2>$null | Out-Null
  if ($LASTEXITCODE -eq 0) {
    $exists = docker ps -a --filter "name=^crawl4ai$" --format "{{.Names}}"
    if ($exists) { docker start crawl4ai | Out-Null }
    else { docker run -d -p 11235:11235 --name crawl4ai --shm-size=1g --restart unless-stopped unclecode/crawl4ai:latest | Out-Null }
    if ($LASTEXITCODE -eq 0) { Ok "Container crawl4ai jalan di http://localhost:11235"; $c4Ok = $true }
  } else { Fail "Docker terinstall tapi belum jalan. Buka Docker Desktop, lalu jalankan script ini lagi dengan -SkipDeploy -Key <key>" }
} else { Fail "Docker belum ada, Crawl4AI dilewati. Install Docker Desktop kalau mau layer backup ini" }

# ---------------------------------------------------------------- Claude Code MCP config
Step "Daftarkan MCP di Claude Code (scope user, berlaku di semua folder)"
if (Has "claude") {
  claude mcp remove crw -s user 2>$null | Out-Null
  claude mcp add --transport http --scope user crw "$Url/mcp" --header "Authorization: Bearer $Key"
  if ($c4Ok) {
    claude mcp remove crawl4ai -s user 2>$null | Out-Null
    claude mcp add --transport sse --scope user crawl4ai http://localhost:11235/mcp/sse
  }
  claude mcp list
} else { Fail "Claude Code CLI belum ada di PATH. Install: npm i -g @anthropic-ai/claude-code, lalu jalankan lagi dengan -SkipDeploy -Key <key>" }

# ---------------------------------------------------------------- done
Step "Selesai"
Write-Host "crw URL : $Url/mcp"
Write-Host "API key : $Key" -ForegroundColor Yellow
Write-Host "Simpan key ini di password manager. Untuk PC kedua:"
Write-Host "  powershell -ExecutionPolicy Bypass -File .\setup-scraping.ps1 -SkipDeploy -Key $Key"
```

## Dockerfile (reference copy; same content is embedded in the script)
```dockerfile
# crw (fastCRW) + headless Chromium for JS pages, as one Vercel container function.
# Tested config (26 Nov 2026): http tier first, Chrome only when a page needs JS.
FROM ghcr.io/fastcrw/crw:0.49.1

RUN apt-get update \
 && apt-get install -y --no-install-recommends chromium fonts-liberation \
 && rm -rf /var/lib/apt/lists/*

ENV PORT=3000 \
    CRW_SERVER__HOST=0.0.0.0 \
    CRW_SERVER__PORT=3000 \
    CRW_RENDERER__MODE=chrome \
    CRW_RENDERER__CHROME__WS_URL=ws://127.0.0.1:9223/ \
    CRW_MCP__HIDE_CREDITS=true \
    RUST_LOG=info

EXPOSE 3000

# CRW_AUTH__API_KEYS comes from the Vercel project env (sensitive), never from this file.
CMD ["sh", "-c", "chromium --headless=new --no-sandbox --disable-gpu --disable-dev-shm-usage --remote-debugging-address=127.0.0.1 --remote-debugging-port=9223 --user-data-dir=/tmp/chrome about:blank >/tmp/chrome.log 2>&1 & sleep 1; exec crw-server"]
```

## Log
- 2026-12-01: exported to vault. Vercel check: `matt-crw` not created yet.
- 2026-11-26: kit built. `$ErrorActionPreference` changed "Stop" → "Continue" (PS 5.1 treats native stderr as terminating).
