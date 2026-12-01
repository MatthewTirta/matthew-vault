---
type: reference
status: draft
updated: 2026-12-01
doc: 01-product-vision
owner: Matt
last_checked: 2026-11-19
source: Claude Project "SELENA" → 01-product-vision.md (exported 2026-12-01, full text)
tags: [selena, bible, product-vision]
---
# Product Vision (ringkasan PVD v1.0)

> Dokumen asli: [[product-vision-document-v1]]. Review terpisah dari chat PROGREZ: [[work/progrez/selena-vision-doc-review]].

## TL;DR
SELENA menjual **kepatuhan dan kedaulatan data**, bukan kecerdasan model. Pitch-nya: "AI yang lolos review Risk & Compliance", karena semua data diproses di server klien (on-prem, zero egress), lengkap dengan RBAC dan audit trail, dengan biaya yang terprediksi tanpa biaya per token.

## Masalah
- Institusi keuangan Indonesia ingin pakai GenAI (layanan nasabah, analisis risiko kredit, fraud detection, pemrosesan dokumen).
- Mayoritas AI komersial jalan di cloud publik dengan server di luar yurisdiksi Indonesia.
- Hasilnya dilema: harus berinovasi, tapi AI cloud global berisiko melanggar regulasi dan membahayakan data sensitif. Project AI tertahan di review keamanan dan compliance.

## Target market
Institusi yang diawasi OJK dan mengelola data sensitif dalam jumlah besar:
- Perbankan (**pilot pertama**, diputuskan 2026-11-19)
- Multifinance & fintech
- Asuransi & sekuritas

## Personas
| Persona | Goal | Pain point |
|---------|------|------------|
| Head of Risk & Compliance | 100% data nasabah tetap di DC lokal, ada audit trail | Takut sanksi OJK dan kebocoran data |
| VP of IT / Infra Architect | Mudah deploy di infra lokal, efisien GPU/CPU | Open-source mentah sulit di-maintain, dioptimasi, diintegrasikan ke legacy |
| BU Lead / Ops Manager | Percepat pemrosesan dokumen, rangkuman, layanan internal | Project AI selalu mentok di review keamanan |
| End-user internal | UI intuitif, respons cepat, akurat sesuai konteks internal | Dilarang pakai AI publik, jadi kerja manual |

## Value pillars
1. **Kedaulatan data & kepatuhan:** seluruh siklus (input, inference, memori) 100% lokal. Tidak ada data keluar ke cloud asing.
2. **Enterprise-ready:** siap pakai, dioptimasi untuk hardware lokal, ada UI, RBAC, audit logging.
3. **Biaya terprediksi:** tidak ada biaya per token, dan tidak tergantung koneksi internet internasional.

## Diferensiasi
| Aspek | AI cloud global | Open-source mentah | SELENA |
|-------|-----------------|--------------------|--------|
| Lokasi data | Luar negeri | Lokal | Lokal / DC Indonesia |
| RBAC & audit | Ada, log di pihak ketiga | Tidak ada, harus dibangun | Bawaan, standar audit perbankan |
| Konteks lokal | Umum | Umum, perlu fine-tune berat | Terminologi keuangan & regulasi Indonesia |
| Biaya | Variabel, USD, naik terus | Hardware + tim dev mahal | Terprediksi |

## Business objectives
1. Market entry: lolos pentest dan compliance review bank.
2. Adopsi menyeluruh di klien, tidak berhenti di PoC.
3. Penghematan terukur → annual renewal tinggi.

## Roadmap (versi PVD, dikoreksi 2026-11-19 dari PDF hal. 5)
| Phase | Tema | Fitur | Target persona | Nilai bisnis |
|-------|------|-------|----------------|--------------|
| 1 | Zero-Egress & Core AI | Local inference engine: deployment LLM lokal tanpa koneksi keluar | Risk & Compliance, VP IT, End-user | Membuktikan kepatuhan residensi data |
| 2 | Integrasi sistem | Domain fine-tuned model (perbankan, POJK, dokumen kredit); SSO/LDAP; internal API gateway ke core banking/CRM; data masking otomatis di log | VP IT, BU Lead, End-user | Percepat konversi PoC → kontrak |

## Keputusan sejak PVD (belum masuk PVD)
- ✅ Deployment komersial **on-prem di klien** dengan **hardware spec standar SELENA**, sama untuk semua klien. DC multi-tenant di luar scope.
- ✅ Pilot pertama: **bank**.
- ✅ **Phase 0 (internal R&D)**: testing model di laptop manager (Intel Core Ultra 7, iGPU) dengan Open WebUI, khusus internal. Nama "Phase 0" 🟡 tentatif.
- ✅ KB: admin menentukan dokumen yang masuk KB, user toggle on/off.
- Konsekuensi ke PVD:
  - Asumsi 1 berubah: klien harus menyediakan spec standar, bukan produk yang menyesuaikan GPU apa pun.
  - Mitigasi risiko GPU (opsi 7B/14B/70B) diganti spec standar + sizing guide (`03`).
  - Klaim "data center berlisensi di Indonesia" (Pillar 1, tabel diferensiasi) tidak berlaku untuk deployment yang diputuskan. Klaim yang dipakai: "on-prem di infrastruktur klien, zero egress".

## Asumsi kunci (harus divalidasi)
1. Klien punya atau mau alokasikan server dengan GPU memadai. → Sekarang: klien mau menyediakan **spec standar SELENA** (lihat RF13).
2. Compliance lebih memilih data residency 100% daripada model cloud yang sedikit lebih pintar. ⚠️ Bisa melemah kalau hyperscaler sudah menawarkan LLM di region Jakarta (RF9).
3. Dokumen internal klien sudah digital dan machine-readable.
4. Lisensi model dasar mengizinkan komersial + redistribusi + kustomisasi.

## Risiko (versi PVD)
| Risiko | Dampak | Mitigasi |
|--------|--------|----------|
| GPU klien lemah → lambat / OOM | Tinggi | ~~Opsi model berbagai ukuran~~ → spec hardware standar + sizing guide sejak awal |
| Regulasi OJK / UU PDP berubah | Tinggi | Arsitektur modular untuk audit log, enkripsi, access control; review regulasi berkala |
| Halusinasi | Tinggi | Strict citation per halaman + grounding ke dokumen terverifikasi (⚠️ bentrok dengan mode general, RF6) |
| Sales cycle 6–12 bulan | Sedang | Paket PoC/sandbox terisolasi, install < 2 hari (⚠️ butuh hardware sudah ada, RF13) |

## Gap & catatan review
Review 2026-11-19 (awal):
- ⚠️ Tidak ada rujukan regulasi spesifik. Tambahkan pedoman OJK *Tata Kelola Kecerdasan Artifisial Perbankan Indonesia* (29 Apr 2025), POJK TI per sektor, UU PDP 27/2022. Lihat `07-regulasi`. (RF2)
- ⚠️ Sizing 7B/14B/70B di risk table tidak sinkron dengan lineup ~32B. Sekarang diganti spec standar. Lihat `02` dan `03`. (RF3)
- ⚠️ Data masking di Phase 2, padahal Persona #1 akan minta sejak PoC. Pertimbangkan pindah ke Phase 1, minimal untuk log. (RF3)
- ✅ Koreksi: domain fine-tune ada di **Phase 2** di PVD asli, bukan Phase 1. Catatan sebelumnya ("fine-tune di Phase 1 berat") salah baca. RAG + prompt + eval set untuk PoC tetap rekomendasi. Lihat `11`.
- ⚠️ Fitur KB toggle (general vs knowledge base) belum ada di PVD, padahal ini core UX. Tambahkan di roadmap. Lihat `04`.
- ⚠️ Lineup 3 model (Selena / Flash / Coder) belum disebut di PVD. Persona tidak mencakup developer, jadi Coder perlu justifikasi.
- ⚠️ UI: Open WebUI hanya untuk testing internal. Rebrand untuk demo klien/komersial butuh enterprise license atau UI lain. Lihat `06`. (RF1)

Review 2026-11-19 (sesi 1, tambahan):
- ⚠️ Phase 1 hanya berisi inference engine. RBAC, audit log, UI dan RAG + citation tidak dijadwalkan di phase mana pun, padahal dijanjikan di Pillar 2 dan jadi goal Persona #1. (RF5)
- ⚠️ Mode general (jawaban tanpa grounding/citation) bertentangan dengan mitigasi halusinasi. Perlu label per jawaban atau admin bisa mematikan mode general per role. (RF6)
- ⚠️ SSO/LDAP di Phase 2 → PoC pakai akun lokal. 🟡 Security review bank kemungkinan menolak. (RF7)
- ⚠️ Pillar biaya tanpa hitungan TCO / break-even vs API. Lead pitch dengan compliance. (RF10)
- ⚠️ Belum ada PoC exit criteria. (RF14)
- ⚠️ Overclaim: fraud detection & analisis risiko kredit butuh ML tabular, bukan chat + RAG. "Standar audit perbankan" tidak menyebut standar apa. (RF15)
- ⚠️ Persona belum mencakup Admin KB dan budget holder/procurement. (RF16)

## Changelog
- 2026-11-19: Ringkasan awal dari PVD v1.0 + gap review.
- 2026-11-19 (sesi 1): Koreksi roadmap (fine-tune = Phase 2, dicek di PDF hal. 5). Tambah section "Keputusan sejak PVD" (on-prem + spec standar, pilot bank, Phase 0, kurasi KB). Update asumsi 1–2, mitigasi risiko, dan gap list (RF5–RF16).

## Sources
- SEL – Product Vision Document v1.0 (internal, dokumen masih direview), project file `SEL - Product Vision Document.docx.pdf`
- [OJK: Tata Kelola Kecerdasan Artifisial Perbankan Indonesia](https://ojk.go.id/id/Publikasi/Roadmap-dan-Pedoman/Perbankan/Pages/Tata-Kelola-Kecerdasan-Artifisial-Perbankan-Indonesia.aspx), diakses 2026-11-19
