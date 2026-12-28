// Ngubah jawaban COROS dan Intervals jadi data siap gambar. Gak nyentuh halaman, jadi bisa dites sendiri.
{
const pad = n => String(n).padStart(2, '0');
const day = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const D = s => new Date(s + 'T00:00:00');
const add = (s, n) => { const d = D(s); d.setDate(d.getDate() + n); return day(d); };
const diff = (a, b) => Math.round((D(b) - D(a)) / 864e5);
const monday = s => add(s, -((D(s).getDay() + 6) % 7));
const sum = a => a.reduce((x, y) => x + (+y || 0), 0);
const avg = a => a.length ? sum(a) / a.length : null;

const SPORT = t => /swim/i.test(t) ? 'swim' : /ride|cycl/i.test(t) ? 'bike' : /run/i.test(t) ? 'run' : /weight|strength|yoga|pilates/i.test(t) ? 'gym' : /walk|hike/i.test(t) ? null : 'play';

/** Jawaban connector -> teks. Yang kepotong ditolak, jangan ditebak. */
function text(res) {
  const p = res?.payload ?? res?.content?.find(c => c.type === 'text')?.text;
  if (typeof p !== 'string') return p;
  if (/\.\.\.\[truncated/.test(p)) throw { code: 'kepotong' };
  return p;
}
function rows(res) {
  let p = text(res);
  if (typeof p === 'string') p = JSON.parse(p);
  if (!Array.isArray(p)) p = p?.result ?? p?.data ?? p?.items;
  if (!Array.isArray(p)) throw { code: 'bentuk' };
  return p;
}
const MIN = s => { const m = /(?:(\d+)\s*h)?\s*(?:(\d+)\s*min)?/.exec(s || ''); return m && (m[1] || m[2]) ? (+m[1] || 0) * 60 + (+m[2] || 0) : null; };
/** COROS: tanggal = hari bangun. */
function sleep(res) {
  const t = String(text(res) ?? '').replace(/\\n/g, '\n'), out = {};
  const parts = t.split(/^\s*(20\d\d-\d\d-\d\d)\s*$/m);
  for (let i = 1; i < parts.length; i += 2) {
    const b = parts[i + 1], f = k => new RegExp(k + ':\\s*([^\\n]+)').exec(b)?.[1];
    const main = MIN(f('Main Sleep \\(asleep\\)'));
    if (main) out[parts[i]] = { min: main, score: +f('Sleep Score') || null, nap: MIN(f('Naps Total(?: \\(asleep\\))?')) || 0 };
  }
  if (!Object.keys(out).length) throw { code: 'bentuk' };
  return out;
}
const acts = res => rows(res).map(a => ({
  id: a.id, day: a.start_date_local.slice(0, 10), time: a.start_date_local.slice(11, 16), sport: SPORT(a.type), type: a.type,
  min: Math.min((a.moving_time || 0) / 60, SPORT(a.type) === 'gym' ? 120 : 1e4), m: a.distance || 0, speed: a.average_speed || 0,
  hr: a.average_heartrate || null, load: a.icu_training_load || 0, ev: a.paired_event_id || null,
  hot: sum((a.icu_hr_zone_times || []).filter((_, k) => k && a.icu_hr_zones?.[k - 1] >= 180)) / 60,
})).filter(a => a.sport);

const NAMES = [[/RUN-T\b/, 'Tes lari 30 menit'], [/uphill|RUN-UTZ/i, 'Lari tanjakan'], [/RUN-UTQ/, 'Threshold nanjak'], [/RUN-Q1/, 'Threshold datar'], [/RUN-HILL/, 'Tanjakan 1 menit'], [/RUN-123/, 'Lari 10-20-30'], [/RUN-OP/, 'Long run Outpace'], [/RUN-VT/, 'Tes ngobrol'], [/RUN-ES/, 'Lari santai + sprint pendek'], [/RUN-E/, 'Lari santai'], [/SWM-T/, 'Tes renang'], [/SWM-V/, 'Cek video renang'], [/SWM-1500/, 'Renang 1.500 m'], [/SWM-A/, 'Renang teknik'], [/SWM-B/, 'Renang panjang'], [/SWM-C/, 'Renang pace lomba'], [/SWM-OW/, 'Latihan laut di kolam'], [/BIK-EV/, 'Sepeda 100 km'], [/BIK-L/, 'Sepeda panjang'], [/BIK-E/, 'Sepeda santai'], [/BIK-CAD/, 'Tangga cadence'], [/BIK-GEAR/, 'Sepeda gigi berat'], [/BIK-SS/, 'Sepeda tempo'], [/BIK-Q/, 'Sepeda 3x8 menit'], [/BIK-3015/, 'Sepeda 30/15'], [/BIK-SIM/, 'Simulasi lomba'], [/BIK-CHK/, 'Cek sepeda bulanan'], [/BIK-T/, 'Tes sepeda 30 menit'], [/BRK-R/, 'Gladi resik'], [/BRK-2/, 'Sepeda + lari pace lomba'], [/BRK-S/, 'Gabungan pendek'], [/BRK-T/, 'Putaran ganti'], [/^BRK/, 'Lari habis sepeda'], [/STR-A/, 'Gym fondasi'], [/STR-B/, 'Gym satu kaki'], [/STR-C/, 'Gym pinggul + tenaga'], [/STR-D/, 'Gym badan atas + core'], [/STR-H/, 'Gym di rumah'], [/STR-M/, 'Gym 20 menit'], [/STR-L/, 'Gym ringan'], [/MOB/, 'Mobility'], [/^FLEX/, 'Olahraga bebas']];
const plain = s => String(s || '').replace(/\s*\[[^\]]*\]/g, '').replace(/\s*\((?:G\d+[^)]*|hard #\d)\)/g, '').replace(/≤\s*/g, 'maks ').trim();
function shape(steps, out = []) {
  for (const s of steps || []) {
    if (s.steps?.length) { for (let r = 0; r < (s.reps || 1); r++) shape(s.steps, out); continue; }
    const rest = s.intensity === 'rest', soft = s.warmup || s.cooldown, z = s.hr?.value || 0;
    out.push([s.distance ? s.distance * 1.45 : s.duration || 60, rest ? 18 : soft ? 40 : z >= 4 ? 100 : z >= 3 ? 90 : 62]);
  }
  return out;
}
const events = res => rows(res).filter(e => e.category === 'WORKOUT' || e.category === 'NOTE' || /^RACE/.test(e.category)).map(e => {
  const sport = e.category === 'NOTE' ? null : SPORT(e.type || ''), raw = e.description || '', steps = shape(e.workout_doc?.steps);
  let min = (e.moving_time || 0) / 60;
  if (sport === 'swim' && min < 15) min = 35; // Intervals ngitung renang kependekan
  const hr = /HR\s*≤\s*(\d+)/.exec(raw)?.[1], rpe = /RPE\s*(\d(?:\s*[-–]\s*\d)?)/.exec(raw)?.[1];
  const lines = raw.split('\n').filter(l => !/^\s*-\s/.test(l) && !/^(warmup|cooldown|main|drill|build|strides|aerobic|tes)\b[^.:]{0,14}$/i.test(l.trim()));
  return { id: e.id, day: e.start_date_local.slice(0, 10), sport, note: e.category === 'NOTE', name: NAMES.find(n => n[0].test(e.name))?.[1] || plain(e.name), min, m: e.workout_doc?.distance || e.distance || 0,
    target: hr ? 'HR maks ' + hr : rpe ? 'RPE ' + rpe.replace(/\s|–/g, x => x === '–' ? '-' : '') : null, text: plain(lines.join('\n')), steps, blank: !e.note && ['run', 'bike', 'swim'].includes(sport) && !steps.length, act: e.paired_activity_id || null };
});
const well = res => rows(res).map(w => ({ day: w.id, fit: w.ctl, tired: w.atl, hrv: w.hrv || null, rhr: w.restingHR || null }));

/** Pasangin rencana sama kenyataan: pakai pasangan Intervals dulu, baru olahraga sama di hari sama. */
function pair(evs, as) {
  const used = new Set(), res = evs.map(e => ({ ...e }));
  const take = (e, a) => { if (a && !used.has(a.id)) { e.done = a; used.add(a.id); } };
  res.forEach(e => take(e, as.find(a => a.id === e.act || a.ev === e.id)));
  res.forEach(e => { if (!e.done && !e.note) take(e, as.find(a => a.day === e.day && a.sport === e.sport && !used.has(a.id) && a.min >= 5)); });
  return { plan: res, extra: as.filter(a => !used.has(a.id)) };
}
const isHard = a => a.sport === 'run' ? a.hot >= 10 : a.sport === 'play' ? a.hot >= 5 : false;

function body(sl, today) {
  const n = sl?.[today], y = sl?.[add(today, -1)];
  if (!n) { const last = Object.keys(sl || {}).sort().at(-1); return { state: 'wait', last, min: last ? sl[last].min : null }; }
  const red = n.min < CFG.sleepRed, two = n.min < CFG.sleepShort && y && y.min < CFG.sleepShort;
  return { state: red || two ? 'easy' : 'ok', min: n.min, why: red ? 'tidur di bawah 5 jam' : two ? 'dua malam di bawah 6 jam' : '' };
}
const hours = (list, from, to) => { const o = {}; for (const a of list) if (a.day >= from && a.day <= to && a.sport) o[a.sport] = (o[a.sport] || 0) + a.min / 60; return o; };
function month(x, ym, today) {
  const a = x.acts.filter(v => v.day.startsWith(ym)), p = x.plan.filter(e => !e.note && e.day.startsWith(ym) && e.day < today), s = Object.entries(x.sleep || {}).filter(e => e[0].startsWith(ym)).map(e => e[1].min);
  return { h: sum(a.map(v => v.min)) / 60, days: new Set(a.map(v => v.day)).size, planned: p.length, done: p.filter(e => e.done).length, sleep: avg(s), nights: s.length, hard: a.filter(isHard).length };
}
globalThis.DATA = { day, D, add, diff, monday, sum, avg, acts, events, well, sleep, pair, body, hours, month, isHard, text, rows };
}
