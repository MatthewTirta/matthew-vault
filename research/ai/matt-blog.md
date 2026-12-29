---
type: project
status: active
updated: 2026-12-01
claude_project: AI Research
tags: [project, web, personal-brand]
---
# matt-blog (personal brand + CV site)

## What it is
Personal branding + CV website yang kebaca kayak blog, tapi tiap update di-ship sebagai code (no CMS). Content only: no backend, no login, no saved forms.

## Current status
- Prototype artifact jadi (15 Sep). Versi "dossier" HTML dibikin ulang 16 Sep dari CV asli (file di chat, bukan artifact).
- Repo lokal: `Desktop\Non Work\matt-blog` di Windows work PC — kosong waktu mulai. Belum ada update sejak Sep.
- Konten boleh placeholder, diisi bertahap.

## Decisions
- Intro loader: terminal / boot-sequence ("Terminal Dossier"), dipanjangin + progress bar.
- Palette: Editorial (off-white paper, ink, blue accent), dark + light mode (toggle "Classify/Declassify").
- Sections: Home (ringkasan semua) · Work (Atlassian consultant, full CV) · Non-Work (Outpace Run Club, 850+ member Strava) · Triathlon journey = **"Transition Zone"** (race log, completed + target, update bulanan).
- Stack rencana: Next.js static + Tailwind + MDX + Vercel (sama kayak [[projects/outpace/web/_overview|Outpace website]]).

## Links
- [Matthew Tirtasaputra — site prototype](https://claude.ai/artifact/WqfoZtaFFZscjWic9LSXhM) (Editorial palette, light/dark, boot loader, 4 sections)
- [Four Ways to Build matt-blog](https://claude.ai/artifact/8AoDCt5EPxxis4adjDLz5n) (4 arah visual + playable loader)
- Chat dossier rebuild: https://claude.ai/chat/3c717e2b-49e4-4a38-86e7-37c038eb4e69

## Ideas / not decided
- Nama section tri lain yang sempat diusulkan: The Long Course, Splits & Story, Next Leg, Field Log, Dossier: Triathlon.
- Graft wiring kalau repo udah gede ([[2026-09-15-graft-evaluation]]).

## Log
- 2026-12-01: exported from AI Research.
- 2026-09-16: dossier HTML rebuilt dari CV (Home/Work/Non-Work/Transition Zone).
- 2026-09-15: arah visual + palette dipilih.
