---
type: research
status: done
updated: 2026-12-01
claude_project: PROGREZ
tags: [work, progrez, selena, ai, regulation, review]
---
# Review: SEL Product Vision Document (Nov 2026)

Review dilakukan di chat PROGREZ "Biaya membuat AI" (18 Nov 2026). Produk: [[projects/selena/_overview|SELENA]], target client bank/finance Indonesia. Teks dokumennya sekarang ada di [[projects/selena/product-vision-document-v1]] (dari PDF di Claude Project SELENA).

## Koreksi yang ditemukan
1. **POJK 11/POJK.03/2022 dilebih-lebihkan.** Doc bilang wajib data center lokal. Faktanya Pasal 35: ayat (1) penempatan lokal, ayat (2) boleh offshore dengan persetujuan OJK, ayat (3) kategori sistem yang eligible (termasuk sistem manajemen internal). Permohonan di Pasal 36, detail teknis sekarang di **PADK 1 Tahun 2026**. POJK 11/2022 cuma untuk bank; asuransi/multifinance pakai POJK 4/POJK.05/2021. Framing yang benar: "offshore = proses approval panjang", bukan "offshore melanggar".
2. **"AI cloud kebanyakan di luar negeri" outdated.** Azure punya region Indonesia Central, Google Vertex AI ada region Jakarta (beberapa model masih global-only).
3. **Klaim cost-efficiency tanpa TCO / break-even.**

## Yang kurang
- Belum refer OJK AI governance guidance (29 Apr 2025: akuntabilitas, human oversight, reliability).
- Tidak ada vision statement / nama produk, objective tidak terukur, roadmap tidak align dengan fitur (RBAC, audit log, local RAG) dan tanpa timeline, belum ada pricing/licensing.
- Risiko belum dibahas: lisensi open-weight model, permission-aware RAG, prompt injection, update mekanisme air-gapped, ketersediaan GPU di Indonesia, UU PDP/DPIA, scope data masking.
- Minor: link TOC rusak, heading kosong, tanda baca nyasar. Frasa "Our Product" ada di section 3.2 (tabel Competitive Differentiation, kira-kira hal. 5).

## Log
- 2026-12-01: link ke teks PVD v1.0 dari export SELENA (was "dokumen tidak ada di vault").
- 2026-12-01: note created from PROGREZ chat export. Detail produk tetap di [[projects/selena/_overview]].
