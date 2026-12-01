---
type: reference
status: draft
updated: 2026-12-01
doc: 00-index
owner: Matt
last_checked: 2026-11-19
source: Claude Project "SELENA" → 00-index.md (exported 2026-12-01, full text)
tags: [selena, bible]
---
# Selena Bible: Index

## Apa itu SELENA
AI assistant yang jalan 100% di infrastruktur klien (on-prem, zero egress), untuk institusi keuangan yang diawasi OJK. Pertanyaan umum dijawab general, pertanyaan spesifik perusahaan dijawab lewat knowledge base (RAG) yang bisa di-toggle user. Admin menentukan dokumen apa yang masuk KB.
Deployment komersial: on-prem di klien dengan **hardware spec standar SELENA** (sama untuk semua klien). Segmen pilot pertama: **bank**.
Lineup sekarang: **Selena** = gpt-oss-20b + system prompt (bukan fine-tune), **Selena Coder** = gpt-oss-20b + kustomisasi Ollama (weights sama), **Selena Flash** = Qwen3 8B, embedding = bge-m3. Detail di `02`.

## Fase kerja
| Fase | Isi | Di mana | Status |
|------|-----|---------|--------|
| Phase 0: internal R&D | Selena dipakai sebagai asisten AI internal karyawan Progrez (dogfooding). Trial & error model dan system prompt | Laptop manager (Intel Core Ultra 7, iGPU), Ollama + Open WebUI tanpa rebrand, khusus internal. Diakses lewat Cloudflare Quick Tunnel (`*.trycloudflare.com`), lihat RF23 | Berjalan |
| Phase 1 (PVD) | Zero-Egress & Core AI di klien | On-prem klien, spec standar | Belum |
| Phase 2 (PVD) | Integrasi sistem + domain fine-tuned model | On-prem klien | Belum |

## Peta bible
Prio = urutan pengerjaan doc backlog. Patokannya: apa yang nge-block demo/PoC pertama ke bank.

| # | Doc | Status | Prio | Isi |
|---|-----|--------|------|-----|
| 00 | `00-index.md` | draft | – | Peta, decision log, open questions, red flags |
| 01 | `01-product-vision.md` | draft | – | Ringkasan Product Vision Doc v1.0 + gap |
| 02 | `02-model-selection.md` | draft | – | Lineup sekarang, isi kustomisasi Selena, tes identitas, kandidat upgrade flagship, eval plan |
| 03 | `03-hardware-sizing.md` | backlog | 3 | Spec standar SELENA, VRAM, concurrent users, context length, laptop dev |
| 04 | `04-rag-kb-architecture.md` | backlog | 2 | Knowledge base, toggle, routing general vs KB, citation, ACL per dokumen, embedding, vector DB final |
| 05 | `05-security-rbac-audit.md` | backlog | 5 | RBAC, audit log, data masking, SSO/LDAP, pentest readiness, bukti zero egress, akses jaringan |
| 06 | `claude/06-platform-ui-licensing.md` | draft | 1 ✅ | Lisensi Open WebUI per fase, opsi UI komersial, Ollama vs vLLM, checklist zero egress, vector DB |
| 07 | `07-regulasi.md` | backlog | 4 | Bank dulu: POJK TI bank, pedoman AI OJK, UU PDP. Asuransi & multifinance menyusul |
| 08 | `08-eval-bahasa-indonesia.md` | backlog | 6 | Benchmark internal: Bahasa Indonesia formal, istilah keuangan, halusinasi |
| 09 | `09-kompetitor.md` | backlog | 8 | Pemain AI lokal/on-prem di Indonesia + global on-prem + hyperscaler region Jakarta |
| 10 | `10-pricing-gtm.md` | backlog | 7 | Model harga, TCO vs API, PoC package + exit criteria, sales cycle |
| 11 | `11-fine-tuning.md` | backlog | 9 | Kapan fine-tune vs RAG cukup (PVD: fine-tune = Phase 2) |

Catatan: doc 06 tersimpan di folder `claude/` karena dibuat lewat tool project. Isinya sama status dengan doc lain.

> Vault: doc ini di-mirror sebagai [[bible-00-index]], [[bible-01-product-vision]], [[bible-02-model-selection]], [[bible-06-platform-ui-licensing]].

Alasan urutan: 06 nge-block demo (RF1) dan nentuin stack. 04 adalah fitur yang bikin demo beda dari chatbot biasa. 03 dibutuhin buat minta/menyiapkan hardware PoC. 07 dibutuhin karena buyer pertama itu Compliance. 05 gerbang masuk PoC di lingkungan klien. 08 nentuin lineup final, tapi demo bisa jalan pakai lineup sekarang. 10 dibutuhin sebelum tanda tangan PoC. 09 ngasah positioning. 11 sudah di Phase 2.

### Research questions untuk doc backlog
- **03:** Satu spec standar SELENA: GPU apa yang muat lineup sekarang (gpt-oss-20b + Qwen3 8B + bge-m3) di vLLM untuk 20/50/100 concurrent users, context 8K/16K/32K? Berapa bedanya kalau flagship naik ke kelas ~30B? Opsi yang realistis dibeli bank Indonesia (L40S, H100, H200, RTX Pro 6000) + harga lokal. Siapa yang pengadaan (klien beli sesuai spec vs Progrez jual bundle/appliance)? Hitungan awal KV cache udah ada di chat sesi 1: gpt-oss-20b ~24 KB/token, Qwen3 8B ~144 KB/token.
- **04:** Gimana desain toggle KB: default ON/OFF, auto-route vs manual? Chunking dokumen POJK/SOP (PDF scan?), citation per halaman, access control per collection/dokumen. Mode general: bisa dimatikan per role, dan jawaban tanpa KB diberi label (system prompt sekarang udah punya label "dari ingatan")? Embedding: bge-m3 cukup untuk Bahasa Indonesia, dan apa alternatif non-CN? Vector DB final: Qdrant vs pgvector. Berapa token budget buat potongan dokumen dengan context yang ada? RAG jangan nyari dokumen buat pertanyaan yang ga butuh (tes identitas narik "9 Sumber").
- **05:** Apa yang biasanya diminta security review bank (pentest, ISO 27001, log retention)? Data masking di level mana (input, log, output)? Apakah akun lokal tanpa SSO/AD bisa lolos PoC? Format bukti zero egress (firewall rule + log). Akses jaringan: LAN/VPN, bukan tunnel publik.
- **07:** Bank dulu: pasal persis soal penempatan sistem elektronik & data di Indonesia untuk bank umum, isi pedoman Tata Kelola AI Perbankan OJK yang relevan ke produk. Kewajiban UU PDP untuk Progrez sebagai vendor software on-prem. Asuransi & multifinance menyusul.
- **08:** Set soal eval (100–200 pertanyaan) dari dokumen publik OJK; metrik akurasi, citation correctness, latency (latency diukur di spec standar, bukan laptop). Baseline = lineup sekarang. Tambah 12 pertanyaan tes identitas dan tes context 8K vs lebih panjang.
- **09:** Siapa yang sudah jual on-prem LLM ke bank Indonesia? Positioning dan harga mereka? Apakah hyperscaler dengan region Jakarta sudah menawarkan LLM dengan data residency Indonesia (menguji RF9)?
- **10:** Pricing per server/per seat/per tahun? Berapa harga PoC? TCO on-prem vs API untuk 20/50/100 user (RF10)? PoC exit criteria? Siapa decision maker dan budget line-nya? Biaya lisensi UI (Open WebUI enterprise) masuk COGS.
- **11:** Apakah RAG + prompt sudah cukup untuk Phase 1? Lisensi dataset regulasi?

## Decision log
| Tanggal | Keputusan | Alasan | Status |
|---------|-----------|--------|--------|
| 2026-11-19 | ~~Selena Flash = gpt-oss-20b~~ | Ringan (16GB), Apache 2.0, asal US | ❌ Superseded 2026-11-19: Flash = Qwen3 8B |
| 2026-11-19 | ~~Selena (DeepSeek) akan diganti~~ | DeepSeek tidak punya model current di kelas ~32B | ✅ Selesai: DeepSeek udah ga dipakai, Selena = gpt-oss-20b |
| 2026-11-19 | ~~Selena Coder base = Qwen (versi terbaru)~~ | Qwen3.8-27B jauh di atas Qwen2.5-Coder-32B | ❌ Superseded 2026-11-19: Coder = gpt-oss-20b |
| 2026-11-19 | Bible dibangun bertahap, doc diperbaiki sambil jalan | Banyak keputusan masih open | ✅ |
| 2026-11-19 | Deployment komersial = on-prem di klien, dengan hardware spec standar SELENA (sama untuk semua klien) | Zero egress beneran; satu spec memudahkan sizing, support, dan eval | ✅ Matt. DC multi-tenant di luar scope. Tiering 7B/14B/70B di PVD diganti spec standar |
| 2026-11-19 | Phase 0 (internal R&D) jalan di laptop manager (Intel Core Ultra 7, iGPU) dengan Ollama + Open WebUI, khusus testing internal | Testing model sebelum ada hardware standar | ✅ Matt. Nama "Phase 0" dikonfirmasi |
| 2026-11-19 | **Lineup sekarang:** Selena = gpt-oss-20b + kustomisasi Ollama, Selena Coder = gpt-oss-20b + kustomisasi Ollama (weights sama), Selena Flash = Qwen3 8B, embedding = bge-m3 | Yang beneran dipakai (konfirmasi Matt + screenshot Open WebUI) | ✅ Matt. Upgrade flagship ke Gemma 4 31B / Qwen3.8-27B: Matt belum tahu |
| 2026-11-19 | Kustomisasi Selena = system prompt (~2,2–2,5K token) + `num_ctx 8192` + `temperature 0.6`. Tidak ada adapter, jadi **bukan fine-tune**. "Latih model" di Phase 0 = nyetel system prompt | Dicek dari `ollama show selena:latest --modelfile` | ✅. Ga bentrok sama PVD (fine-tune tetap Phase 2) |
| 2026-11-19 | Segmen pilot pertama = bank | Dari Matt | ✅. `07` fokus regulasi bank dulu |
| 2026-11-19 | Admin menentukan dokumen yang masuk KB; user toggle KB on/off | Dari Matt | ✅. Default toggle & auto-route masih open |
| 2026-11-19 | Urutan backlog: 06 → 04 → 03 → 07 → 05 → 08 → 10 → 09 → 11 | Patokan: blocker demo/PoC pertama | ✅ |
| 2026-11-19 | Koreksi: di PVD asli, Domain Fine-Tuned Model ada di Phase 2, bukan Phase 1 | Dicek di PDF hal. 5; ringkasan `01` sebelumnya salah | ✅ |

## Open questions (dari Matt)
Sudah terjawab:
- [x] Hosting → on-prem di klien, spec standar. DC multi-tenant tidak (2026-11-19)
- [x] Segmen pilot pertama → bank (2026-11-19)
- [x] Lineup model → Selena & Coder = gpt-oss-20b, Flash = Qwen3 8B (2026-11-19)
- [x] Nama fase internal sekarang → Phase 0 (2026-11-19)
- [x] Isi kustomisasi Ollama → system prompt + 2 parameter, tanpa adapter (2026-11-19)
- [x] "Latih model" → nyetel system prompt, bukan fine-tune (2026-11-19)
- [x] Selena ngaku ChatGPT? → tidak (1 tes, 12 pertanyaan, 2026-11-19). Tapi ngarang fakta teknis, lihat RF20
- [x] "32B" / GPU (sebagian) → spec hardware standar, detail di `03`. Concurrent users per klien masih open
- [x] UI (sebagian) → Open WebUI hanya untuk testing internal. UI komersial belum diputuskan, opsi di `06`
- [x] KB toggle (sebagian) → kurasi dokumen oleh admin. Default ON/OFF dan auto-route vs manual masih open

Masih open:
- [ ] Selena boleh nyebut "gpt-oss buatan OpenAI" sebagai model dasar? (rekomendasi: boleh)
- [ ] Patch "fakta teknis" di system prompt (`02`) udah dipasang + tes ulang per pertanyaan 3×?
- [ ] Akses Open WebUI Phase 0 diganti dari Quick Tunnel ke LAN/VPN, atau minimal dikunci (RF23)?
- [ ] Reasoning panel disembunyiin dari end user di versi bank?
- [ ] Hasil tes kecepatan (`eval rate`) gpt-oss-20b vs qwen3:8b vs qwen3:30b-a3b
- [ ] RAM laptop dev berapa? (🟡 kemungkinan ≥32GB)
- [ ] Screenshot preset Selena / Flash / Coder di Open WebUI
- [ ] Web search di Open WebUI laptop dev aktif atau mati?
- [ ] Rencana upgrade flagship ke Gemma 4 31B / Qwen3.8-27B masih jalan? (Matt 2026-11-19: belum tahu)
- [ ] Demo ke calon klien bank jalan di mana (laptop dev, demo box, hardware klien)? (Matt 2026-11-19: belum tahu)
- [ ] Demo ke bank: rebrand jadi SELENA (butuh Open WebUI enterprise atau UI lain) atau branding Open WebUI utuh?
- [ ] Quote Open WebUI enterprise untuk skenario SELENA. Siapa yang email?
- [ ] Spike LibreChat 1–2 hari: fitur RAG, RBAC, SSO/LDAP, audit log cukup buat bank?
- [ ] Inference engine produksi = vLLM (rekomendasi `06`). Setuju?
- [ ] Hardware spec standar: klien beli sendiri sesuai spec, atau Progrez jual bundle/appliance?
- [ ] Target concurrent users per klien (input sizing spec standar)
- [ ] Mode general: bisa dimatikan per role? Jawaban tanpa KB diberi label "tidak berbasis dokumen internal"?
- [ ] PoC exit criteria: akurasi, latency, lolos pentest, jumlah user aktif?
- [ ] Narasi asal model: Flash (Qwen3) dan embedding (bge-m3) asal CN. Siapkan jawaban atau ganti ke asal US/EU? (RF8)
- [ ] Selena Coder untuk siapa: IT internal klien, atau tim sendiri? Masuk Phase 1 atau add-on?
- [ ] Bible untuk siapa (Matt + dev, atau juga sales)? Project Progrez atau venture terpisah?

## Red flags tracker
| # | Red flag | Severity | Owner | Status |
|---|----------|----------|-------|--------|
| RF1 | UI berbasis Open WebUI. ✅ Dicek: rebrand **dan co-branding** dalam bentuk apa pun dilarang tanpa enterprise license; white-label untuk dijual ulang wajib lisensi. Phase 0 internal dengan branding utuh aman. Harga enterprise tidak publik. Screenshot yang dirujuk belum ada di project knowledge | Tinggi, blocker sebelum demo klien & komersial | Matt | Open. Opsi: enterprise license, LibreChat (MIT), atau demo dengan branding utuh. Lihat `06` |
| RF2 | Vision doc belum mengutip regulasi spesifik (pedoman Tata Kelola AI Perbankan OJK Apr 2025, POJK TI, UU PDP). Klaim "melanggar aturan OJK" terlalu general | Sedang | Matt | Open, `07` fokus bank dulu |
| RF3 | Inkonsistensi: risk table menyebut tier 7B/14B/70B, lineup menyebut ~32B. Data masking di Phase 2 padahal compliance butuh Day 1. ~~Fine-tune sudah di Phase 1~~ salah baca: di PVD, fine-tune ada di Phase 2 | Sedang | Matt | Open. Tiering diganti spec standar (tinggal update PVD). Masking masih open |
| RF4 | Persepsi asal model (Chinese-origin) bisa jadi objection Risk & Compliance | Sedang → Rendah | Matt | Sebagian beres: flagship & Coder sekarang gpt-oss-20b (US). Sisa: Flash & embedding, lihat RF8 |
| RF5 | Phase 1 PVD hanya berisi Local Inference Engine. RBAC, audit log, UI (Pillar 2) dan RAG + strict citation (mitigasi halusinasi) tidak dijadwalkan di phase mana pun | Tinggi | Matt | Open |
| RF6 | Mode general (tanpa grounding, tanpa citation) bertentangan dengan mitigasi halusinasi PVD: "respons dibatasi ke dokumen terverifikasi" | Sedang | Matt | Open. Sebagian dimitigasi: system prompt Selena udah wajibin label "(ini dari ingatanku, belum terverifikasi)" buat fakta umum. Lihat `04` |
| RF7 | RBAC di Phase 1 tapi SSO/LDAP baru Phase 2, jadi PoC pakai akun lokal. Security review bank kemungkinan menolak 🟡 | Sedang | Matt | Open, lihat `05` |
| RF8 | Flash (Qwen3 8B, Alibaba) dan embedding (bge-m3, BAAI) asal CN, sementara flagship asal US. Perlu jawaban siap atau alternatif asal US/EU kalau bank punya kebijakan asal vendor | Sedang | Matt | Open, lihat `02` / `04` |
| RF9 | Asumsi PVD "cloud global = server luar negeri" mungkin sudah outdated (hyperscaler punya region Jakarta) ⚠️ belum dicek. Kalau benar, diferensiasi tinggal on-prem/zero egress + kontrol penuh | Tinggi | Matt | Open, riset di `09` |
| RF10 | Pillar biaya tanpa TCO. Untuk jumlah user kecil, GPU on-prem kemungkinan lebih mahal dari API 🟡. Pitch harus dibuka dengan compliance | Sedang | Matt | Open, lihat `10` |
| RF11 | Flash (Qwen3 8B dense, 8B aktif) bisa jadi lebih lambat dari Selena (gpt-oss-20b, 3.6B aktif) 🧪. ✅ KV cache-nya juga 6× lebih boros per token (~144 KB vs ~24 KB): 100 user di 8K butuh ~121 GB vs ~20 GB. Alternatif: Selena reasoning `low` sebagai Flash | Sedang → Tinggi buat produksi multi-user | Matt | Open, tunggu hasil tes `eval rate` |
| RF12 | Testing di laptop iGPU: latency/throughput tidak representatif untuk produksi. Demo ke bank dari laptop berisiko memberi kesan "lambat". Semua testing bergantung pada 1 laptop | Sedang | Matt | Open |
| RF13 | PoC "install < 2 hari" mengasumsikan hardware spec standar sudah ada di klien. Kalau belum, procurement GPU bank bisa berbulan-bulan 🟡. Perlu opsi demo box / loaner | Tinggi | Matt | Open, lihat `03` / `10` |
| RF14 | Tidak ada PoC exit criteria, jadi business objective #2 (adopsi, tidak berhenti di PoC) tidak terukur | Sedang | Matt | Open, lihat `10` |
| RF15 | Klaim PVD belum terdefinisi/overclaim: "sesuai standar audit perbankan" (standar yang mana?), use case fraud detection & analisis risiko kredit (ML tabular, bukan chat + RAG) | Sedang | Matt | Open, lihat `05` / `07` |
| RF16 | Persona belum mencakup Admin KB (kurasi dokumen) dan budget holder/procurement | Rendah | Matt | Open |
| RF17 | Flash pakai Qwen3 8B (generasi sebelum Qwen3.8). Model lebih baru di kelas yang sama perlu dicek sebelum lineup dikunci | Sedang | Matt | Open, lihat `02` / `08` |
| RF18 | Ollama tidak layak untuk produksi multi-user (benchmark: jeblok di ~10 concurrent user) ✅. Kustomisasi Selena (system prompt + parameter) ada di Modelfile Ollama, yang tidak dibaca vLLM, jadi harus dipindah ke layer aplikasi | Sedang | Matt | Open, lihat `06` |
| RF19 | vLLM mengirim usage stats secara default ✅. Kalau tidak dimatikan, klaim zero egress gugur. Open WebUI juga perlu `OFFLINE_MODE=true`, dan web search / tool `browser.search` harus mati | Tinggi (gampang di-fix) | Matt | Open, checklist di `06`, bukti di `05` |
| RF20 | Template harmony bawaan nulis "You are ChatGPT" + "Knowledge cutoff: 2024-06". Tes 2026-11-19: Selena ga ngaku ChatGPT ✅, tapi (a) bilang "bukan buatan OpenAI" padahal model dasarnya gpt-oss dari OpenAI, (b) ngarang "arsitektur GPT-4-turbo-style", (c) ngarang knowledge cutoff 19 Nov 2026. Jawaban soal diri sendiri harus konsisten dengan dokumen provenance | Sedang | Matt | Sebagian beres. Fix: patch "fakta teknis" di system prompt (`02`), lalu tes ulang |
| RF21 | Context `num_ctx 8192`, padahal system prompt makan ~2,2–2,5K token. Sisa ~5,5K buat dokumen RAG + riwayat + reasoning + jawaban. 🧪 Risiko dokumen/riwayat terpotong. RAG juga ikut narik dokumen buat pertanyaan yang ga butuh ("9 Sumber" di tes identitas) | Sedang | Matt | Open, lihat `02` / `03` / `04` |
| RF22 | System prompt spesifik Progrez (nama perusahaan, persona santai "aku/kamu", humor, contoh HR). Versi bank butuh template per klien + varian bahasa formal | Sedang | Matt | Open, sebelum demo bank |
| RF23 | Open WebUI Phase 0 diakses lewat **Cloudflare Quick Tunnel** (`*.trycloudflare.com`). ✅ Quick Tunnel = naruh localhost ke internet publik, tanpa akun, pembatasan akses opsional. 🟡 Trafik lewat Cloudflare dan TLS kemungkinan diterminasi di sana. Isi KB (dokumen internal Progrez, detail infra klien) bisa dijangkau dari internet, cuma dilindungi login Open WebUI. Bertentangan dengan klaim Selena sendiri ("tidak dikirim ke layanan luar") dan narasi zero egress kalau ini kebawa ke demo | Tinggi | Matt | Open. Fix: akses lewat LAN/VPN kantor. Kalau harus tunnel: named tunnel + Cloudflare Access/`--allowed-mail`, matikan signup. Jangan pernah dipakai buat demo bank |

## Changelog
- 2026-11-19: Bible dibuat. Seed dari Product Vision Document v1.0 + riset model awal.
- 2026-11-19 (sesi 1): Jawaban Matt (hosting on-prem + spec standar, pilot bank, Open WebUI untuk testing, laptop dev Phase 0, kurasi KB oleh admin) masuk decision log. Koreksi roadmap PVD (fine-tune = Phase 2). Tambah tabel fase kerja, prioritas backlog, RF5–RF16, open questions baru.
- 2026-11-19 (sesi 1, update 2): Lineup diganti sesuai yang beneran dipakai: Selena & Coder = gpt-oss-20b + Ollama, Flash = Qwen3 8B, embedding bge-m3. DeepSeek tidak dipakai. RF4 turun, RF8/RF11/RF17 ditulis ulang.
- 2026-11-19 (sesi 1, update 3): Nama Phase 0 dikonfirmasi. Doc 06 dibuat (draft). RF1 diupdate dengan temuan lisensi, tambah RF18 (Ollama ga skala + Modelfile) dan RF19 (telemetry vLLM). Open questions baru dari 06.
- 2026-11-19 (sesi 1, update 4): Modelfile Selena dibedah. Kustomisasi = system prompt + num_ctx + temperature, bukan fine-tune ("latih model" kejawab). Phase 0 ternyata dogfooding sebagai asisten internal Progrez. RF6 sebagian dimitigasi, RF19 ditambah web search, tambah RF20 (identitas ChatGPT), RF21 (context 8K), RF22 (system prompt spesifik Progrez).
- 2026-11-19 (sesi 1, update 5): Hasil tes identitas masuk RF20 (ga ngaku ChatGPT, tapi ngarang fakta teknis). RF11 ditambah angka KV cache 6×. RF21 ditambah RAG narik dokumen tanpa perlu. Tambah RF23 (Phase 0 diakses lewat Cloudflare Quick Tunnel).
