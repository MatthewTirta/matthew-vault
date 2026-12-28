---
type: prompt
status: active
updated: 2026-12-28
tags: [coach-tirta, bible, prompt]
---
# Prompt 2: update bible

Dipakai sesudah riset M10-M14 selesai.

## Baca
`coach-tirta-bible.md` (utuh), `guardrails.md`, riset M10-M14, `plans/2027-02-proposal.md`, `notes-for-rework.md`.

## Tahap 1: usulan dulu, jangan ngedit
Kasih Matt satu tabel pendek: apa yang ditambah, diganti, dibuang, dan kenapa. Paling banyak 15 baris, yang paling ngaruh di atas. Tandai mana yang cuma pengalaman pelatih. Kalau ada yang bentrok sama keputusan Matt di prompt 1, bilang terang-terangan dan debat, tapi dia yang mutusin. **Berhenti dan tunggu jawabannya.**

## Tahap 2: sesudah di-ok
1. Bible naik ke v1.4. Tulis nilai lama di changelog.
2. Bagian Session library diganti kartu sesi dari riset. Strength jadi daftar gerakan + sesi jadi.
3. Bible harus lebih pendek atau sama panjang, bukan makin tebal. Yang dobel digabung, yang gak kepakai dibuang.
4. Tambah satu halaman depan "Baca ini aja": bentuk minggu, batas HR, sesi yang dilindungi, dan kapan harus berhenti.
5. Tiap aturan tetap punya sumber. Guardrails jangan disentuh tanpa ok terpisah.
6. Renang ditulis dalam kelipatan 50 m, dan langkahnya pakai format yang kebaca Intervals (lihat `intervals-icu-connector.md`).

## Cek sebelum bilang selesai
- Angka di bible, guardrails, kalender Januari, dan `dashboard/config.js` gak saling bentrok.
- Gak ada aturan lutut yang balik.
- Semua kode aturan yang disebut masih ada.

## Penutup
Commit dan push. Kasih tau Matt dua file yang harus diganti di Claude Project "Coach Tirta": bible dan guardrails. Kalender Februari belum disentuh, itu nunggu rekap 1 Feb.
