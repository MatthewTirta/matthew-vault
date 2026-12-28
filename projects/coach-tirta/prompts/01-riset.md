---
type: prompt
status: active
updated: 2026-12-28
tags: [coach-tirta, research, prompt]
---
# Prompt 1: riset sesi dan gerakan

Kerjain **satu bagian per giliran**, lalu berhenti dan lapor. Matt pakai plan Pro: jangan bikin subagent.

## Tujuan
Bible udah kuat di aturan (M1-M9), tapi tipis di isi: sesinya kayak apa, gerakannya apa aja, naiknya gimana, dan mana yang paling efisien buat orang kerja 9-5 dengan 5,5-6,5 jam seminggu. Isi yang kosong itu. Jangan ngulang M1-M9.

## Baca dulu
1. `CLAUDE.md`
2. `projects/coach-tirta/_overview.md`, `guardrails.md`, `notes-for-rework.md`, `plans/2027-02-proposal.md`
3. `coach-tirta-bible.md` bagian 2, 5, 6, 10, 11
4. `research-brief.md` bagian Source rules. Itu berlaku penuh: buka sumbernya, kasih nilai bukti, jangan ngarang.
5. Riset lama yang satu topik (M2 strength, M3 renang, M4 sepeda, M5 lari, M9 progresi). Catat apa yang udah kejawab.

## Yang udah diputusin Matt, jangan dibuka lagi
- Batas lari santai HR 155, sepeda 145. Latihan berat maksimal 2 per minggu.
- Senin libur, Minggu long run Outpace, gym sore habis kerja 2 kali seminggu.
- Target utama Bintan (± Oktober 2027). Belitung (± April 2027) di bawah 3:20, bagusnya 3:15.
- Punya indoor trainer tanpa power meter, kolam 50 m, gym lengkap, treadmill. Laut jarang.
- Gak ada aturan atau pembahasan lutut rutin. Cedera dibahas cuma kalau Matt lapor.

## Bagian
| # | File | Pertanyaan |
|---|---|---|
| 1 | `research/research-m10-strength-moves.md` | Gerakan mana yang paling berguna buat triathlete, dan buat apa. 20-30 gerakan: kaki, pinggul, betis, dorong, tarik, bahu buat renang, core, plyo, mobility. Tiap gerakan: gunanya, cara, kesalahan umum, versi gampang dan susah, alat pengganti. Susun jadi 4-6 sesi 20 dan 40 menit yang gak ngebosenin. |
| 2 | `research/research-m11-swim-sessions.md` | Drill mana yang benerin masalah apa, dan mana yang buang waktu. Cara Matt nemu masalahnya sendiri pakai video HP. 8-10 sesi kolam 50 m, dari teknik sampai 1.500 m nyambung, plus latihan laut di kolam. |
| 3 | `research/research-m12-run-sessions.md` | Sesi yang paling ngaruh buat 10 km sesudah sepeda di 2-3 lari per minggu: santai, tanjakan, threshold, sprint pendek, long run, lari habis sepeda. Cara naiknya dari 5 ke 10 km ke atas. Bentuk lari: apa yang terbukti dan apa yang mitos. |
| 4 | `research/research-m13-bike-sessions.md` | Sesi trainer 45-60 menit tanpa power meter, pakai HR dan rasa. Long ride, cadence, posisi, makan di sepeda, aman di rombongan. |
| 5 | `research/research-m14-efficient-week.md` | Gabungin semuanya: kalau cuma 5,5-6,5 jam, menit mana yang paling berharga? Sesi mana yang boleh dibuang duluan? Transisi, latihan gabungan, dan cara naik dari Belitung ke Bintan. |

## Cari di mana
Mulai dari review sistematis dan uji terkontrol. Lanjut ke materi pelatih resmi (World Triathlon, federasi, British Triathlon, NSCA) dan pelatih yang jelas orangnya. Konten sosial cuma buat liat apa yang orang lakuin, bukan bukti.

## Bentuk hasil
Maksimal sekitar 25 KB per file, frontmatter sesuai vault. Isinya:
1. **Jawaban singkat:** 5-8 hal yang paling layak dikerjain, tiap poin ada nilai buktinya.
2. **Tabel temuan:** ID (M10-F01 dst), temuan, nilai bukti, siapa yang diteliti, cocok gak buat Matt, sumber.
3. **Kartu sesi atau gerakan**, bahasa Indonesia santai, pakai bentuk ini:
   - Nama · buat apa (satu kalimat) · kapan dipakai · berapa lama
   - Langkahnya
   - Target (HR, rasa, atau pace)
   - Versi 20 menit
   - Cara naik minggu depan
   - Tanda berhasil, dan kesalahan umum
4. **Orang sering lakuin, tapi buktinya lemah.**
5. **Usulan perubahan bible:** aturan lama, usulan baru, alasannya. Usulan aja.
6. **Sumber:** yang dibuka, dan yang ketemu tapi gak kebuka.

## Batas
- Jangan ngubah bible, guardrails, atau kalender Intervals di tahap ini.
- Repo ini publik. Jangan nulis data kesehatan, lokasi, atau orang lain.
- Bukan dokter.
- Commit cuma file riset yang dibuat: `vault(coach-tirta): riset M10 ...`, lalu push.

## Laporan tiap bagian
Maksimal 10 baris, bahasa santai, tanpa kode aturan: 3 hal paling berguna, 1 hal yang bikin kaget, 1 hal yang lu gak yakin, dan bagian berikutnya apa.
