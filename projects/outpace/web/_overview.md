---
type: project
status: active
updated: 2026-12-29
tags: [project, outpace, web]
---
# Outpace website

Website komunitas, bahasa Inggris. Tagline: **"Outpace Yourself"**. Brand: [[projects/outpace/_overview|Outpace]].

## Status
- **Yang live:** outpace.space masih versi lama (Next.js, cabang `main`).
- **Yang baru:** dibangun ulang pakai Astro, di cabang `redesign/outpace-yourself`. Belum diluncurin, Matt mau nambah fitur dulu.
- **Preview publik:** https://outpace-dev.vercel.app (angka lomba di sana contoh, form gak nyimpen).
- Udah ada kalender lomba 2027 (23 lomba, dipilah Road / Trail / Ultra / Multisport) dan tombol "I'm in" tanpa akun.

## Keputusan (Matt)
- Tanpa login, leaderboard, Strava sync, pendaftaran event, pembayaran, dan admin (kecuali `/admin/races`, daftar kru buat kalender lomba).
- Gak perlu Next.js. Animasi harus halus.
- Foto asli aja, gak ada orang buatan AI. Referensi rasa: Huruhara.

## File asli (di luar vault)
- **Repo aktif:** [OneDrive\Desktop\MattPlayground\outpace-site](file:///C:/Users/matth/OneDrive/Desktop/MattPlayground/outpace-site) → GitHub `MatthewTirta/outpace-web`
- **Mulai baca dari:** `README.md`, lalu `docs/homepage-v2/HANDOFF.md`. Itu yang paling baru kalau beda sama catatan ini.
- **Riset AI:** `ai-share/START.md` di repo itu
- Folder `outpace-web` di MattPlayground, Desktop, dan `OUTPACE BUSINESS` = salinan lama. Jangan dipakai.

## Log
- 2026-12-29: disamain sama repo (was: Next.js + Tailwind, arah desain belum dipilih, apparel pre-order di web). Pindah dari `projects/outpace/website.md`.
- 2026-12-28: rebuild dari nol dimulai. Tagline website jadi "Outpace Yourself" (was "Run First, Coffee After").
