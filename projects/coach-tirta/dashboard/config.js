// Semua angka yang boleh diganti ada di sini. Aturan ikut guardrails v1.4 dan bible v1.4.
globalThis.CFG = {
  easyRun: 155, easyBike: 145,        // batas HR santai
  sleepRed: 300, sleepShort: 360,     // menit: <5 jam, atau <6 jam dua malam beruntun
  sleepMonth: 390,                    // rata-rata 6,5 jam buat naik bulan depan
  hardMax: 2,                         // latihan berat per minggu (Matt, 28 Des 2026)
  since: '2026-08-31',
  goal: { name: 'Belitung', date: '2027-04-24', target: '3:15', note: 'Tanggal 2027 belum diumumin. Patokan dari 2026: 25-26 April.' },
  lanes: [['swim', 1500], ['bike', 40000], ['run', 10000]],
  // Bukti kecepatan, badan segar dan dipisah per olahraga
  proof: [
    ['Renang 1,5 km', '35:30', 'pace tes 2 Des, 2:22 per 100 m', '39-41'],
    ['Sepeda 40 km', '78:00', 'kecepatan lomba Ancol 13 Sep, 30,8 km/jam', '86-89'],
    ['Lari 10 km', '56:18', '10,3 km kencang 22 Nov', '62-65'],
    ['Transisi 2x', '6:00', 'tebakan, belum pernah dites', '5-8'],
  ],
  total: ['2:56', '3:12-3:23'], // jumlah kolom di atas
  road: [
    ['2027-01-09', '100 km sepeda', 'Syaratnya: ride 2 jam di HR maksimal 145 dan perut aman. Kalau belum, pulang di km 60 sampai 70.'],
    ['2027-01-14', 'Tes renang', '400 m lalu 200 m. Yang dikalahin: 2:22 per 100 m.'],
    ['2027-01-19', 'Tes lari 30 menit', 'Nentuin kecepatan lari Februari.'],
    ['2027-02-01', 'Rekap Januari', 'Jam latihan naik cuma kalau sesinya jadi dan tidurnya cukup.'],
    ['2027-04-24', 'Belitung', 'Target di bawah 3:20, bagusnya 3:15.', 1],
    ['2027-10-02', 'Bintan, target utama', 'Tanggal 2027 belum diumumin. Patokan dari 2026: 3-4 Oktober.', 1],
  ],
};
