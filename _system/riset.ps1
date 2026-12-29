# Lets the Codex in the Windows app do the open research tasks of one project.
# Usage: powershell -ExecutionPolicy Bypass -File _system/riset.ps1 -Folder projects/outpace/apparel
# Rules for Codex: _system/riset-ai.md. Model chosen by Matt: gpt-6.3-astra, medium, or low for light tasks.
param(
  [Parameter(Mandatory = $true)][string]$Folder,
  [ValidateSet('low', 'medium')][string]$Effort = 'medium',
  [string]$Model = 'gpt-6.3-astra'
)

$vault = Split-Path $PSScriptRoot
$research = Join-Path (Join-Path $vault $Folder) 'research'
$tasks = Join-Path $research 'tugas'
if (-not (Test-Path -LiteralPath (Join-Path $research 'CARA-KERJA.md'))) { Write-Error "No research/CARA-KERJA.md in $Folder"; exit 1 }
if (-not (Get-ChildItem -LiteralPath $tasks -Filter brief.md -Recurse -ErrorAction SilentlyContinue)) { Write-Error "No brief.md in $tasks"; exit 1 }

$app = Get-AppxPackage OpenAI.Codex
if (-not $app) { Write-Error 'The Codex app is not installed on this computer.'; exit 1 }
$codex = Join-Path $app.InstallLocation 'app\resources\codex.exe'

function Get-VaultState {
  # Branch plus the content of every changed or new file outside the task folder.
  $skip = ":!$($Folder.TrimEnd('/','\').Replace('\','/'))/research/tugas"
  Push-Location $vault
  try {
    $files = @(git ls-files -mo --exclude-standard -- . $skip | Where-Object { Test-Path -LiteralPath $_ })
    $hashes = $files | ForEach-Object { "$_ $((Get-FileHash -LiteralPath $_).Hash)" }
    (@(git branch --show-current; git status --porcelain -- . $skip) + $hashes) -join "`n"
  } finally { Pop-Location }
}
$before = Get-VaultState

$options = @(
  'exec', '--model', $Model, '--sandbox', 'workspace-write', '--ephemeral', '--color', 'never', '--cd', $tasks,
  '-c', 'web_search=live', '-c', "model_reasoning_effort=$Effort",
  '-c', 'mcp_servers.notion.enabled=false', '-c', 'mcp_servers.figma.enabled=false'
)
"You are the researcher (AI periset). Read '$PSScriptRoot\riset-ai.md', then '$research\CARA-KERJA.md'. Do the open tasks in this folder." | & $codex @options -
$code = $LASTEXITCODE
if ((Get-VaultState) -ne $before) { Write-Warning 'Something outside the task folder changed while Codex ran. Check git status.' }
exit $code
