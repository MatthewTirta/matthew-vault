---
type: reference
status: draft
updated: 2026-12-01
doc: 06-platform-ui-licensing
owner: Matt
last_checked: 2026-11-19
source: Claude Project "SELENA" → claude/06-platform-ui-licensing.md (exported 2026-12-01, full text)
tags: [selena, bible, ui, licensing, infra]
---
# Platform, UI & Licensing

## TL;DR
- **Open WebUI di Phase 0 (internal, branding utuh): aman.** ✅ Adopt.
- **Demo ke bank & komersial dengan nama SELENA: wajib Open WebUI enterprise license, atau ganti UI.** Rebrand dan co-brand dalam bentuk apa pun dilarang tanpa lisensi. Harga enterprise tidak dipublikasikan, berbasis quote per seat. ✅
- **Inference engine produksi: vLLM, bukan Ollama.** Alasannya performa, bukan regulasi: Ollama mulai jeblok di ~10 concurrent user, vLLM stabil sampai ~100. Ollama tetap dipakai buat laptop dev. ✅
- **Zero egress butuh konfigurasi eksplisit.** vLLM ngirim usage stats secara default, harus dimatikan. Open WebUI perlu `OFFLINE_MODE=true` dan web search dimatikan. Plus blok outbound di level network. ✅
- Next step: minta quote Open WebUI enterprise, paralel spike LibreChat (MIT) 1–2 hari.

## Konteks
RF1 nge-block demo ke klien karena UI SELENA sekarang adalah Open WebUI. Doc ini nentuin: (1) apa yang legal di tiap fase, (2) opsi UI komersial, (3) inference engine buat produksi multi-user, (4) apa yang harus dikonfigurasi supaya klaim zero egress bisa dibuktikan ke Risk & Compliance bank.

## Findings

### 1. Lisensi Open WebUI (dicek 2026-11-19)
- ✅ Sejak v0.6.6 (19 Apr 2025), lisensinya BSD-3 + **branding protection clause**. Bukan lagi lisensi open source yang disetujui OSI.
- ✅ Nama dan logo "Open WebUI" tidak boleh diubah, dihapus, atau disamarkan, **kecuali** salah satu ini terpenuhi:
  1. ≤50 user dalam periode 30 hari
  2. Substantive contributor + izin tertulis (kasus khusus)
  3. Enterprise license yang secara eksplisit mengizinkan perubahan branding
- ✅ **Rebranding dan co-branding dalam bentuk apa pun dilarang**, termasuk nama organisasi, logo, link bermerek, dan teks seperti "Managed by Company X". Branding Open WebUI tetap utuh pun ga bikin co-branding jadi boleh.
- ✅ White-label untuk dijual ulang wajib enterprise/proprietary license.
- ✅ Yang boleh tanpa lisensi: pakai apa adanya dengan branding utuh, user internal tanpa batas jumlah, SSO/LDAP, plugin, ganti ikon model & background chat lewat setting bawaan.
- ✅ Kode sampai v0.6.5 tetap BSD-3 murni dan boleh di-fork tanpa batasan branding.
- 🟡 Harga enterprise tidak dipublikasikan (per Okt 2026). Berbasis quote, kabarnya dihitung per jumlah end user (seat).
- 🟡 Ganti nama model jadi "Selena" di model selector kemungkinan termasuk kustomisasi konten, bukan co-branding. Tapi "SELENA" sebagai identitas produk di header/login = co-branding. Kalau ragu, Open WebUI sendiri minta kirim screenshot sebelum launch.
- ⚠️ Pengecualian ≤50 user ditulis untuk deployment internal. Ga jelas apakah berlaku buat demo box Progrez yang tujuannya jualan. Jangan dipakai sebagai dasar rebrand demo tanpa konfirmasi tertulis dari Open WebUI.

**Implikasi per fase**

| Fase | Pakai Open WebUI dengan branding utuh | Rebrand jadi SELENA |
|------|---------------------------------------|---------------------|
| Phase 0 (internal, laptop) | ✅ Boleh | 🟡 Kemungkinan boleh (≤50 user), tapi ga perlu |
| Demo ke calon bank | ✅ Boleh, tapi bank lihat "Open WebUI", bukan SELENA | ❌ Butuh enterprise license (⚠️ atau konfirmasi tertulis) |
| Komersial di bank | ✅ Boleh secara lisensi, tapi produknya kebaca "Open WebUI gratisan + markup" | ❌ Butuh enterprise license |

### 2. Opsi UI komersial

| Opsi | Lisensi | Rebrand | Kelebihan | Kekurangan | Verdict |
|------|---------|---------|-----------|------------|---------|
| Open WebUI + enterprise license | Proprietary | ✅ dengan lisensi | Udah dipakai, fitur lengkap (RBAC, SSO/LDAP, RAG), ada vendor support | Harga ga publik, biaya naik per seat di tiap bank, ketergantungan vendor | **Revisit** setelah dapat quote |
| LibreChat | MIT ✅ | ✅ bebas, skala berapa pun | Lisensi paling bersih untuk white-label | Perlu migrasi dari Open WebUI, fitur RAG/RBAC perlu dicek 🧪 | **Test** (spike 1–2 hari) |
| AnythingLLM (Docker) | MIT 🟡 | ✅ ada fitur white-label di versi Docker | RAG bawaan, workspace per dokumen | Lebih ke single-team, multi-user enterprise perlu dicek 🧪 | **Revisit** |
| Fork Open WebUI v0.6.5 | BSD-3 ✅ | ✅ bebas | Gratis, basis kode familiar | Beku di Apr 2025. Semua security fix sejak itu harus di-backport sendiri. Pentest bank bakal nemu CVE lama | **Skip** |
| LobeHub (LobeChat) | LobeHub Community License | ❌ distribusi versi modifikasi butuh commercial license 🟡 | UI bagus | Lisensi ga cocok buat white-label | **Skip** |
| Build sendiri (Next.js) | Milik sendiri | ✅ | Kontrol penuh, ga ada biaya lisensi UI | Paling lama, RBAC/audit/RAG dibangun dari nol | **Revisit** setelah PoC pertama |

Catatan: system prompt Selena sekarang nyebut tombol unduh P/W/PDF/X dan tag `<code_interpreter>`, yang kemungkinan fitur/plugin spesifik Open WebUI 🟡. Kalau ganti UI, fitur ini harus dicek ada padanannya, atau system prompt-nya disesuaikan.

### 3. Inference engine (dicek 2026-11-19)
- ✅ Ollama oke buat 1 user, tapi ga skala. Satu studi benchmark nemu Ollama mulai jeblok di ~10 concurrent user (error rate ~39% di 100 user), sementara vLLM stabil sampai ~100 user tanpa request gagal.
- ✅ Pola yang sama di benchmark lain: di 50 concurrent user, vLLM ~920 tok/s total vs Ollama ~155 tok/s, dan time-to-first-response Ollama naik ke ~3,2 detik vs vLLM ~145 ms. (Model 8B, hardware beda dari spec kita, angka relatif yang relevan.)
- ✅ Tidak ada regulasi yang melarang Ollama. Ini murni soal performa multi-user.
- ✅ vLLM punya recipe resmi buat gpt-oss-20b (`vllm serve openai/gpt-oss-20b`), muat di 1 GPU kelas A100.
- 🟡 Qwen3 8B dan bge-m3 di vLLM: kemungkinan didukung, perlu dites.
- 🟡 Lisensi: vLLM Apache 2.0, Ollama MIT. Belum dicek ulang di sesi ini.
- ⚠️ **Kustomisasi Selena ada di Modelfile Ollama** (✅ dicek 2026-11-19: system prompt ~2,2–2,5K token, `num_ctx 8192`, `temperature 0.6`, reasoning `medium`; detail di `02`). vLLM ga baca Modelfile. Semua ini harus dipindah ke layer aplikasi (preset model di UI atau gateway) sebelum pindah ke produksi.
- SGLang belum dievaluasi. vLLM udah cukup buat keputusan sekarang.

### 4. Zero egress: yang wajib dikonfigurasi (dicek 2026-11-19)
- ✅ **vLLM mengumpulkan usage stats secara default** (tipe CPU/GPU, memori, arsitektur model, versi, dll). Matikan dengan `VLLM_NO_USAGE_STATS=1` atau `DO_NOT_TRACK=1`, atau bikin file `~/.config/vllm/do_not_track`.
- ✅ Open WebUI: `OFFLINE_MODE=true` mematikan version check, download dari HuggingFace Hub, dan auto-update model embedding/reranking/Whisper. Model embedding harus disiapkan di cache sebelum offline. Open WebUI menyatakan tidak ada usage telemetry.
- ✅ Docs Open WebUI juga nyontohin Docker network `internal: true`, jadi container ga punya rute keluar.
- ⚠️ **Web search harus mati.** Template gpt-oss di Ollama mendukung tool `browser.search`/`browser.open`, dan Open WebUI punya fitur web search 🟡. Kalau aktif, pertanyaan user bisa keluar ke internet.
- ⚠️ Ollama: perilaku outbound belum dicek.
- Prinsip buat compliance: jangan cuma ngandelin env var. Blok outbound di firewall/network, terus kasih bukti (aturan firewall + log) ke Risk & Compliance.

### 5. Vector DB (dicek 2026-11-19)
- ✅ Qdrant: Apache 2.0, self-hosted tanpa versi berbayar di server, ada hybrid search + filter payload (berguna buat ACL per dokumen).
- ✅ pgvector: PostgreSQL License (permissive). Cocok kalau bank lebih nyaman dengan Postgres.
- ✅ Chroma, Milvus juga Apache 2.0.
- Keputusan final di `04` (tergantung desain ACL dan citation).

## Implikasi untuk SELENA
1. **Phase 0 ga perlu diubah.** Open WebUI dengan branding utuh, nama model "Selena" lewat setting bawaan.
2. **Sebelum demo ke bank, pilih satu:** (a) enterprise license Open WebUI, (b) migrasi ke LibreChat, atau (c) demo pakai Open WebUI branding utuh dan jelasin terbuka bahwa UI-nya open source. Opsi (c) legal tapi melemahkan positioning "produk siap pakai".
3. **Stack produksi target (🟡 rekomendasi):** UI (TBD) → vLLM (gpt-oss-20b + Flash) → embedding server → Qdrant/pgvector, semua di network internal tanpa rute keluar.
4. **Pindahin identitas Selena** (system prompt, `num_ctx`, `temperature`, reasoning level) dari Modelfile Ollama ke layer aplikasi dan version control, supaya ganti engine ga ngubah perilaku.
5. **Checklist zero egress** masuk paket install standar (env var vLLM + `OFFLINE_MODE` + web search off + network policy + bukti), dan jadi lampiran buat Risk & Compliance di `05`.

## Open questions
- [ ] Berapa quote Open WebUI enterprise untuk skenario SELENA (multi-klien, per bank ~X user)? Siapa yang email?
- [ ] LibreChat: fitur RAG, RBAC, SSO/LDAP, audit log cukup buat bank? Ada padanan tombol unduh dan code interpreter? (spike 1–2 hari)
- [ ] Demo ke bank: rebrand (butuh lisensi/UI lain) atau branding Open WebUI utuh?
- [ ] Qwen3 8B dan bge-m3 jalan mulus di vLLM?
- [ ] Ollama punya outbound call apa aja di laptop dev?
- [ ] Web search di Open WebUI laptop dev sekarang aktif atau mati?

## Changelog
- 2026-11-19: Draft awal. Lisensi Open WebUI per fase, opsi UI komersial, Ollama vs vLLM, checklist zero egress, vector DB.
- 2026-11-19 (update): Isi Modelfile Selena masuk ke section inference engine. Tambah web search ke checklist zero egress. Catatan fitur tombol unduh & code interpreter buat migrasi UI. Klarifikasi: alasan vLLM murni performa, bukan regulasi.

## Sources
- `ollama show selena:latest --modelfile` dari laptop dev (Matt, 2026-11-19)
- [Open WebUI License](https://docs.openwebui.com/license/), diakses 2026-11-19
- [Open WebUI for Enterprise](https://docs.openwebui.com/enterprise/), diakses 2026-11-19
- [Open WebUI Enterprise License: Terms and Pricing (2026), vdf.ai](https://vdf.ai/blog/open-webui-enterprise-license/), diakses 2026-11-19
- [Run Open WebUI Offline](https://docs.openwebui.com/tutorials/maintenance/offline-mode/), diakses 2026-11-19
- [Hardening Open WebUI](https://docs.openwebui.com/getting-started/advanced-topics/hardening/), diakses 2026-11-19
- [LibreChat LICENSE (MIT), GitHub](https://github.com/LibreChat-AI/LibreChat/blob/main/LICENSE), diakses 2026-11-19
- [AnythingLLM](https://anythingllm.com/), diakses 2026-11-19
- [Towards LobeHub 1.0 (perubahan lisensi)](https://lobehub.com/blog/towards-lobe-chat-v1), diakses 2026-11-19
- [Benchmarking Ollama and vLLM for Concurrent LLM Serving, MDPI Applied Sciences](https://www.mdpi.com/2076-3417/16/11/5435), diakses 2026-11-19
- [Ollama vs vLLM: Performance Benchmark 2026, SitePoint](https://www.sitepoint.com/ollama-vs-vllm-performance-benchmark-2026/), diakses 2026-11-19
- [GPT OSS, vLLM Recipes](https://docs.vllm.ai/projects/recipes/en/stable/OpenAI/GPT-OSS.html), diakses 2026-11-19
- [vLLM Usage Stats Collection](https://docs.vllm.ai/en/latest/usage/usage_stats/), diakses 2026-11-19
- [Best Vector Database for RAG (2026), vdf.ai](https://vdf.ai/blog/best-vector-database-for-rag/), diakses 2026-11-19
