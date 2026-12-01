---
type: project
status: active
updated: 2026-12-01
claude_project: SELENA
tags: [project, ai, product, selena]
---
# SELENA

## What it is
AI assistant yang jalan 100% di infrastruktur klien (on-prem, zero egress) buat institusi keuangan yang diawasi OJK. Dijual atas **compliance + kedaulatan data**, bukan kepintaran model. Pertanyaan umum dijawab general, pertanyaan spesifik perusahaan lewat knowledge base (RAG) yang bisa di-toggle user; admin yang nentuin dokumen apa yang masuk KB.
Source of truth: bible di Claude Project "SELENA", sekarang di-mirror di sini → [[bible-00-index]].

## Current status (bible terakhir 2026-11-19)
- **Phase 0 (internal R&D) jalan:** Selena dipakai sebagai asisten AI internal karyawan Progrez (dogfooding). Laptop manager (Intel Core Ultra 7, iGPU), Ollama + Open WebUI tanpa rebrand. Phase 1 & 2 (PVD) belum mulai.
- **Lineup sekarang:**
  - **Selena** = gpt-oss-20b (OpenAI, Apache 2.0) + system prompt ~2,2–2,5K token + `num_ctx 8192` + `temperature 0.6`. **Bukan fine-tune.**
  - **Selena Coder** = gpt-oss-20b (weights sama) + kustomisasi Ollama.
  - **Selena Flash** = Qwen3 8B (Alibaba).
  - **Embedding** = bge-m3 (BAAI).
- **Bible:** 00, 01, 02, 06 = draft. 03, 04, 05, 07–11 = backlog. Urutan kerja: 06 → 04 → 03 → 07 → 05 → 08 → 10 → 09 → 11.
- **Tes identitas (3 run):** Selena ga pernah ngaku ChatGPT, tapi nyangkal asal OpenAI 3/3 dan ngarang fakta teknis. Patch v2 "Fakta teknis" udah ditulis di [[bible-02-model-selection]], belum dipasang di system prompt.

## Decisions (Matt)
- Deployment komersial = on-prem di klien dengan **hardware spec standar SELENA**, sama buat semua klien. DC multi-tenant di luar scope.
- Pilot pertama = **bank**.
- Open WebUI cuma buat testing internal (Phase 0). UI komersial belum diputusin.
- Admin kurasi dokumen KB, user toggle KB on/off.
- "Latih model" di Phase 0 = nyetel system prompt. Fine-tune tetap Phase 2 (sesuai PVD).
- DeepSeek ga dipakai lagi.
- Bible dibangun bertahap, diperbaiki sambil jalan.

## Open items
- [ ] Pasang patch v2 di system prompt (bukan di chat), tes ulang per pertanyaan 3× di Selena + Coder.
- [ ] Putusin: Selena boleh nyebut "gpt-oss buatan OpenAI"?
- [ ] RF23: ganti akses Phase 0 dari Cloudflare Quick Tunnel ke LAN/VPN (atau minimal named tunnel + Access, signup off). Jangan dipakai buat demo bank.
- [ ] Kirim angka `eval rate` (gpt-oss-20b vs qwen3:8b vs qwen3:30b-a3b) + RAM laptop buat doc 03.
- [ ] UI buat demo bank: quote Open WebUI enterprise / spike LibreChat / demo branding utuh.
- [ ] Demo bank jalan di mana (laptop dev, demo box, hardware klien)? Hardware: klien beli sesuai spec atau Progrez jual bundle?
- [ ] Target concurrent users per klien, PoC exit criteria.
- [ ] Flash (Qwen3) + embedding (bge-m3) asal CN: siapin jawaban atau ganti (RF8).
- [ ] Upgrade flagship ke Gemma 4 31B / Qwen3.8-27B masih jalan? (Matt: belum tahu)
- [ ] Bible untuk siapa, dan SELENA itu project Progrez atau venture terpisah?
- [ ] Tambah vault block ke project instructions SELENA.

Full list open questions + 23 red flags: [[bible-00-index]].

## Red flags paling tinggi
- **RF1** Open WebUI: rebrand/co-brand dilarang tanpa enterprise license. Blocker demo.
- **RF23** Phase 0 kebuka ke internet via `*.trycloudflare.com`.
- **RF19** vLLM kirim usage stats default; Open WebUI butuh `OFFLINE_MODE=true`; web search harus mati.
- **RF5** RBAC, audit log, UI, RAG + citation ga dijadwalin di phase mana pun di PVD.
- **RF9** Asumsi "cloud global = server luar negeri" kemungkinan outdated (hyperscaler punya region Jakarta).
- **RF13** PoC "install < 2 hari" butuh hardware udah ada di bank.

## Ideas / not decided
Rekomendasi Claude yang belum dikonfirmasi Matt:
- Inference produksi = **vLLM** (Ollama jeblok di ~10 concurrent user). Ollama tetap buat laptop dev.
- Stack target: UI (TBD) → vLLM → embedding server → Qdrant/pgvector, network internal tanpa rute keluar.
- Flash diganti Selena reasoning `low` (weights sama, KV cache 6× lebih hemat dari Qwen3 8B).
- System prompt dipindah dari Modelfile ke layer aplikasi + version control, jadi template per klien (varian bahasa formal buat bank).
- Halaman "Model provenance & licensing" buat Risk & Compliance.
- "Selena Pro" = gpt-oss-120b kalau spec standar punya GPU 80GB.

## Docs (full text)
- [[project-instructions]] · [[bible-00-index]] · [[bible-01-product-vision]] · [[bible-02-model-selection]] · [[bible-06-platform-ui-licensing]]
- Dokumen asli: [[product-vision-document-v1]] (PVD v1.0, teks dari PDF)
- Review PVD dari chat PROGREZ (POJK 11/2022 Pasal 35, region cloud Jakarta): [[work/progrez/selena-vision-doc-review]]

## Links
- Chat project: [SELENA BIBLE & RESEARCH](https://claude.ai/chat/2d01fcf8-d7e5-457a-9937-9cce7000a785) (2026-11-19, satu-satunya chat di project)
- Artifact/dashboard: belum ada.

## Log
- 2026-12-01: full export dari Claude Project SELENA. Ganti draft memory. Perubahan vs draft: lineup sekarang Selena & Coder = gpt-oss-20b, Flash = Qwen3 8B, embedding bge-m3 (was Flash = gpt-oss, Selena = DeepSeek, Coder = Qwen); "cari pengganti DeepSeek" udah selesai; target bukan lagi "handle ~32B models" tapi hardware spec standar on-prem di klien (was "offline AI yang Matt host sendiri buat klien"); KB toggle udah jadi keputusan (admin kurasi, user toggle). Tambah status Phase 0, red flags, open items, docs.
- 2026-11-19: sesi 1 bible. Lineup dikonfirmasi, Modelfile dibedah (bukan fine-tune), doc 06 ditulis, tes identitas 3 run, RF20–RF23 ditambah.
- 2026-11-18: PVD v1.0 direview di chat PROGREZ ([[work/progrez/selena-vision-doc-review]]).
