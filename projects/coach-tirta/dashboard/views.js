// Gambar tiap tab. Terima data jadi (x) dan pilihan layar (S), balikin HTML. Nilai dari luar selalu lewat esc().
{
const { D, add, diff, monday, sum, avg, body, hours, month, isHard } = DATA;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const NM = { swim: 'Renang', bike: 'Sepeda', run: 'Lari', gym: 'Gym', play: 'Main' }, ORDER = ['swim', 'bike', 'run', 'gym', 'play'];
const HR = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'], BL = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const dow = s => HR[D(s).getDay()], tgl = s => +s.slice(8) + ' ' + BL[+s.slice(5, 7) - 1];
const n1 = v => v == null || !isFinite(v) ? '-' : (Math.round(v * 10) / 10).toFixed(1).replace('.', ','), n0 = v => v == null ? '-' : Math.round(v);
const jm = m => m == null ? '-' : m < 60 ? Math.round(m) + '\u00a0menit' : Math.floor(Math.round(m) / 60) + '\u00a0jam' + (Math.round(m) % 60 ? '\u00a0' + Math.round(m) % 60 : '');
const low = s => s.charAt(0).toLowerCase() + s.slice(1), up = s => s.charAt(0).toUpperCase() + s.slice(1);
const km = (m, sp) => sp === 'swim' ? Math.round(m).toLocaleString('id-ID') + ' m' : n1(m / 1000) + ' km';
const ms = (s, sp) => !s ? '' : sp === 'bike' ? n1(s * 3.6) + ' km/jam' : (t => Math.floor(t / 60) + ':' + String(Math.round(t % 60) % 60).padStart(2, '0'))((sp === 'swim' ? 100 : 1000) / s) + (sp === 'swim' ? ' /100 m' : ' /km');
const k = sp => `style="--k:var(--${sp})"`, pr = on => `aria-pressed="${!!on}"`;
const key = list => `<p class="key">${list.map(s => `<span><i class="dot" ${k(s)}></i>${NM[s]}</span>`).join('')}</p>`;
const none = (x, src, what) => `<p class="dim">${x.err[src] ? esc(x.err[src]) : what + ' belum masuk, masih ditarik.'}</p>`;
const did = a => `${a.m >= 50 ? km(a.m, a.sport) + ', ' : ''}${jm(a.min)}${a.hr ? ', HR ' + n0(a.hr) : ''}`;

function bag(e) {
  if (!(e.sport === 'bike' && e.min >= 90) && e.min < 100) return '';
  const h = e.min / 60, lo = Math.round(40 * h / 5) * 5, hi = Math.round(60 * h / 5) * 5;
  return `<details><summary>Isi tas dan makanan</summary><ul class="pre" style="padding-left:20px"><li>${h >= 3 ? 'Sarapan 2-3 jam sebelumnya, 75-150 g karbo.' : 'Camilan karbo sebelum berangkat.'}</li><li>${lo}-${hi} g karbo buat ${jm(e.min)}, mulai dari jam pertama. Kalau satu gel 25 g, itu ${Math.ceil(lo / 25)}-${Math.ceil(hi / 25)} gel. Cek bungkusnya.</li><li>${h >= 2 ? 'Garam: 300-600 mg sodium per jam.' : 'Air, plus elektrolit kalau panas.'}</li><li>Timbang badan sebelum dan sesudah. Takaran minum lu belum ada angkanya.</li><li>Ban dalam, pompa, lampu, HP, uang.</li></ul></details>`;
}
/** Menu gym dari catatan: pembuka, daftar gerakan, penutup. Balikin '' kalau bentuknya bukan menu. */
function menu(txt) {
  const p = txt.trim().split(/\n\s*\n/); if (p.length < 2) return '';
  const li = p[1].split('\n').filter(Boolean).map(l => { const m = /^Pasangan \d+, (\d+) putaran: (.+?), langsung (.+)$/.exec(l.trim()); return m ? `<li><b>${m[1]}x</b><span>${esc(up(m[2]))}<br>${esc(up(m[3]))}</span></li>` : `<li><b></b><span>${esc(l)}</span></li>`; }).join('');
  return `<p class="sm">${esc(p[0])}</p><ul class="menu">${li}</ul>${p[2] ? `<p class="sm">${esc(p.slice(2).join(' '))}</p>` : ''}`;
}
function session(e, today) {
  const a = e.done, past = e.day < today, st = a ? 'Jadi' : past ? 'Lewat' : 'Rencana', tot = sum(e.steps.map(s => s[0])) || 1, gym = e.sport === 'gym' && !a && !past ? menu(e.text) : '';
  return `<div class="ses"><h1>${esc(e.name)}</h1><p class="dim">${st}${a ? ' jam ' + esc(a.time) : ''}</p>
  <p class="nums"><span>${a ? did(a) : jm(e.min)}</span>${e.target ? `<span>${esc(e.target)}</span>` : ''}</p>
  ${e.blank && !a && !past ? '<p><b>Sesi ini kosong di jam.</b> Langkahnya gak kebaca. Bilang ke gw di chat, nanti gw tulis ulang.</p>' : ''}
  ${!a && !past && e.steps.length > 1 ? `<div class="shape" role="img" aria-label="Bentuk sesi">${e.steps.map(s => `<i style="flex:${s[0] / tot};height:${s[1]}%"></i>`).join('')}</div>` : ''}
  ${!a && !past ? bag(e) : ''}${gym || (e.text ? `<details><summary>Catatan coach</summary><p class="pre">${esc(e.text)}</p></details>` : '')}</div>`;
}
function hero(x, S, t) {
  const d = S.day || t, es = x.plan.filter(e => e.day === d), ex = x.extra.filter(a => a.day === d), lead = es.find(e => !e.note)?.sport || ex[0]?.sport || '';
  const seg = `<div class="seg">${[[-1, 'Kemarin'], [0, 'Hari ini'], [1, 'Besok']].map(([o, l]) => `<button data-day="${add(t, o)}" ${pr(d === add(t, o))}>${l}</button>`).join('')}</div>`;
  let b = es.filter(e => !e.note).map(e => session(e, t)).join('') + ex.map(a => `<div class="ses"><h1>${NM[a.sport]}, di luar rencana</h1><p class="nums"><span>${did(a)}</span></p></div>`).join('') + es.filter(e => e.note).map(e => `<div class="ses"><h2>${esc(e.name)}</h2><p class="pre">${esc(e.text)}</p></div>`).join('');
  if (!x.has.events) b = none(x, 'events', 'Rencana');
  else if (!b) { const nx = x.plan.find(e => !e.note && e.day > d); b = `<h1>${d < t ? 'Kosong, sesuai rencana.' : 'Istirahat.'}</h1>${nx ? `<p>Berikutnya ${dow(nx.day)}: ${esc(low(nx.name))}, ${jm(nx.min)}${nx.target ? ', ' + esc(nx.target) : ''}.</p>` : ''}`; }
  return `<section class="hero ${lead === 'run' ? '' : lead}">${seg}${d === t ? '' : `<p class="dim">${dow(d)} ${tgl(d)}</p>`}${b}</section>`;
}
function badan(x, t) {
  if (!x.has.sleep) return `<section><h2>Kondisi badan</h2>${none(x, 'sleep', 'Tidur dari COROS')}</section>`;
  const b = body(x.sleep, t);
  if (b.state === 'wait') return `<section><h2>Tidur semalam belum sync</h2><p>Terakhir masuk: ${jm(b.min)}, bangun ${tgl(b.last)}. Itu bukan tidur semalam.</p><p class="dim">Buka app COROS, tarik layarnya ke bawah, tunggu sebentar, lalu pencet Tarik ulang di sini.</p></section>`;
  return `<section><h2>${b.state === 'ok' ? 'Badan aman, jalanin rencananya.' : 'Tidurnya kurang. Yang berat jadi santai.'}</h2><p>Tidur ${jm(b.min)}, bangun ${tgl(t)}.${b.why ? ' Alasannya: ' + b.why + '.' : ''}</p><p class="dim sm">Sakit, demam, atau nyeri dada: jangan latihan, periksa ke dokter.</p></section>`;
}
/** Paling banyak tiga omongan, yang paling penting duluan. */
function says(x, t) {
  const out = [], ok = x.has.acts && x.has.events; if (!ok) return out;
  const last = x.acts.map(a => a.day).sort().at(-1), gap = last ? diff(last, t) : 0, miss = x.plan.filter(e => !e.note && !e.done && e.day > last && e.day < t);
  const bl = x.plan.filter(e => e.blank && !e.done && e.day >= t && e.day <= add(t, 7));
  if (bl.length) out.push(['Ada sesi kosong di jam', `${bl.map(e => `${esc(e.name)} ${dow(e.day)}`).join(', ')}. Bilang ke gw di chat biar ditulis ulang.`]);
  if (gap >= 3 && miss.length) {
    const f = d => x.well.find(w => w.day === d)?.fit, a = f(last), b = f(t) ?? f(add(t, -1));
    out.push([`${gap} hari. Jam lu kangen dipakai.`, `Terakhir gerak ${dow(last)} ${tgl(last)}. Yang lewat: ${miss.map(e => esc(low(e.name))).join(', ')}.${a && b && b < a ? ` Kebugaran turun dari ${n1(a)} ke ${n1(b)}.` : ''} Gak perlu dikejar, tapi yang berikutnya jangan ikut lewat. Kenapa bolong?`, last]);
  }
  const wk = x.acts.filter(a => a.day >= monday(t) && isHard(a)); if (wk.length > CFG.hardMax) out.push(['Udah kebanyakan yang berat', `${wk.length} latihan berat minggu ini, batas lu ${CFG.hardMax}. Sisanya santai semua.`]);
  const p = [...x.plan].reverse().find(e => e.done && ['run', 'bike'].includes(e.sport) && diff(e.day, t) <= 7 && e.target?.startsWith('HR')), cap = p && +p.target.match(/\d+/)[0];
  if (p && p.done.hr > cap) out.push([`${esc(p.name)} ${dow(p.day)} kekencengan`, `HR rata-rata ${n0(p.done.hr)}, batasnya ${cap}. Kalau naik lewat batas, jalan dulu.`]);
  const h = x.extra.find(a => isHard(a) && diff(a.day, t) <= 7); if (h) out.push([`${NM[h.sport]} ${dow(h.day)} kehitung berat`, `Di luar rencana, ${n0(h.hot)} menit di HR 180 ke atas. Lu emang gampang naik, tapi badan tetap bayar.`]);
  const big = x.plan.filter(e => !e.note && !e.done && e.day >= t && e.day <= add(t, 6)).sort((a, b) => b.min - a.min)[0];
  if (big) out.push(['Yang paling penting minggu ini', `${esc(big.name)}, ${dow(big.day)} ${tgl(big.day)}, ${jm(big.min)}${big.target ? ', ' + esc(big.target) : ''}. Kalau cuma bisa satu, ini.`]);
  return out.slice(0, 3);
}
const WHY = ['Kerjaan', 'Capek', 'Ada janji', 'Males', 'Sakit'];
const REPLY = { Kerjaan: 'Oke. Sesi berikutnya potong jadi 20 menit aja, yang penting jadi.', Capek: 'Tidur dulu malam ini. Sesi berikutnya santai.', 'Ada janji': 'Wajar. Taruh latihannya sebelum janjian, bukan sesudah.', Males: 'Jujur, gw hargai. Pakai sepatu, 10 menit, kalau masih males boleh pulang.', Sakit: 'Jangan latihan dulu. Demam, nyeri dada, atau sesak: periksa ke dokter.' };
function strip(x, S, t) {
  const cells = Array.from({ length: 14 }, (_, i) => add(t, i - 9)).map(d => {
    const dn = [...x.plan.filter(e => e.done && e.day === d).map(e => e.done), ...x.extra.filter(a => a.day === d)], pl = x.plan.filter(e => !e.note && !e.done && e.day === d);
    const lab = `${dow(d)} ${tgl(d)}: ${dn.length ? dn.map(a => NM[a.sport]).join(', ') + ' jadi' : ''}${pl.length ? ' ' + pl.map(e => NM[e.sport]).join(', ') + (d < t ? ' lewat' : ' rencana') : ''}${!dn.length && !pl.length ? 'kosong' : ''}`;
    return `<button data-day="${d}" class="${d === t ? 'now' : ''}" ${pr(d === (S.day || t))} aria-label="${lab}">${dn.map(a => `<i class="dot" ${k(a.sport)}></i>`).join('')}${pl.map(e => `<i class="dot ${d < t ? 'x' : 'o'}" ${k(e.sport)}></i>`).join('')}<span>${+d.slice(8)}</span></button>`;
  }).join('');
  return `<section class="w"><h2>Dua minggu</h2><div class="strip">${cells}</div>${key(['swim', 'bike', 'run', 'gym'])}<p class="dim sm">Penuh jadi, lingkaran rencana, putus-putus lewat. Pencet harinya buat liat isinya.</p></section>`;
}
function today(x, S, t) {
  const q = says(x, t);
  return hero(x, S, t) + `<div style="display:grid;gap:14px">${badan(x, t)}<section><h2>Kata datanya</h2>${q.length ? q.map(s => `<div class="say"><h3>${s[0]}</h3><p>${s[1]}</p>${s[2] ? `<div class="chips">${WHY.map(w => `<button data-why="${w}" data-gap="${s[2]}" ${pr(x.why[s[2]] === w)}>${w}</button>`).join('')}</div>${x.why[s[2]] ? `<p>${REPLY[x.why[s[2]]]}</p>` : ''}` : ''}</div>`).join('') : x.has.acts && x.has.events ? '<p>Gak ada yang perlu diributin. Jalan terus.</p>' : none(x, x.has.acts ? 'events' : 'acts', 'Data')}</section></div>` + strip(x, S, t);
}
function cols(items, h = 130) { // items: {parts:[[warna, nilai]], tip, plan}
  const mx = Math.max(...items.map(i => sum(i.parts.map(p => p[1]))), .01);
  return `<div class="cols" style="height:${h}px">${items.map((i, n) => `<button data-tip="${esc(i.tip)}" class="${i.plan ? 'plan' : ''}" ${pr(n === items.length - 1)} aria-label="${esc(i.tip)}" style="height:100%">${i.parts.filter(p => p[1] > 0).map(p => `<i class="${p[2] ? 'soft' : ''}" style="--k:${p[0]};height:${p[1] / mx * (h - 6)}px"></i>`).join('')}</button>`).join('')}</div><p class="read" aria-live="polite">${esc(items.at(-1).tip)}</p>`;
}
const htxt = o => ORDER.filter(s => o[s] > .04).map(s => `${NM[s].toLowerCase()} ${n1(o[s])}`).join(', ');
function week(x, S, t) {
  if (!x.has.events && !x.has.acts) return `<section class="w">${none(x, 'events', 'Rencana')}</section>`;
  const up = Array.from({ length: 7 }, (_, i) => add(t, i)), pl = x.plan.filter(e => !e.note && e.day >= t && e.day <= up[6]), mon = monday(t);
  const plan = {}; pl.forEach(e => plan[e.sport] = (plan[e.sport] || 0) + e.min / 60);
  const past = [1, 2, 3, 4].map(i => hours(x.acts, add(mon, -7 * i), add(mon, -7 * i + 6)));
  const left = {}; x.plan.filter(e => !e.note && !e.done && e.day >= t && e.day <= add(mon, 6)).forEach(e => left[e.sport] = (left[e.sport] || 0) + e.min / 60);
  const wk = Array.from({ length: 12 }, (_, i) => add(mon, -7 * (11 - i))).map(w => { const o = hours(x.acts, w, add(w, 6)), now = w === mon, r = now ? sum(Object.values(left)) : 0; return { parts: [...(now ? ORDER.map(s => [`var(--${s})`, left[s] || 0, 1]) : []), ...ORDER.map(s => [`var(--${s})`, o[s] || 0])], tip: `${now ? 'Minggu ini' : 'Minggu ' + tgl(w)}: ${n1(sum(Object.values(o)))} jam${r ? ` jadi, ${n1(r)} jam lagi di rencana` : htxt(o) ? '. ' + htxt(o) : ''}` }; });
  const ym = S.month || t.slice(0, 7), r = month(x, ym, t), y = +ym.slice(0, 4), mo = +ym.slice(5), first = (D(ym + '-01').getDay() + 6) % 7, len = new Date(y, mo, 0).getDate(), pct = r.planned ? r.done / r.planned : 0;
  const sel = S.cal?.startsWith(ym) ? S.cal : ym === t.slice(0, 7) ? t : ym + '-01';
  const cell = d => { const a = x.acts.filter(v => v.day === d), ms = d < t && x.plan.some(e => !e.note && !e.done && e.day === d); return `<button data-cal="${d}" class="${ms ? 'miss' : ''}" ${pr(d === sel)} aria-label="${tgl(d)}, ${n0(sum(a.map(v => v.min)))} menit">${a.map(v => `<i style="--k:var(--${v.sport});flex:${Math.max(v.min, 8)}"></i>`).join('')}<b>${+d.slice(8)}</b></button>`; };
  const sa = x.acts.filter(a => a.day === sel), sm = x.plan.filter(e => !e.note && !e.done && e.day === sel);
  const fails = [pct < .8 && 'sesi yang jadi di bawah 80%', r.nights >= 10 && r.sleep < CFG.sleepMonth && 'tidur di bawah 6 jam 30'].filter(Boolean), monthDone = ym < t.slice(0, 7);
  return `<section><h2>Tujuh hari ke depan: ${n1(sum(pl.map(e => e.min)) / 60)} jam</h2>${x.has.events ? up.map(d => { const e = x.plan.filter(v => v.day === d); return `<div class="day"><b>${dow(d).slice(0, 3)} ${+d.slice(8)}</b><div>${e.length ? e.map(v => `<p>${v.sport ? `<i class="dot ${v.done ? '' : 'o'}" ${k(v.sport)}></i>` : ''}<span>${esc(v.name)}${v.note ? v.name === 'Olahraga bebas' ? '<br><span class="dim sm">opsional</span>' : '' : `<br><span class="dim sm">${v.done ? 'jadi, ' + jm(v.done.min) : jm(v.min)}${v.target && !v.done ? ', ' + esc(v.target) : ''}${v.blank && !v.done ? ', <span class="warn">kosong di jam</span>' : ''}</span>`}</span></p>`).join('') : '<span class="dim">Istirahat</span>'}</div></div>`; }).join('') : none(x, 'events', 'Rencana')}</section>
  <div style="display:grid;gap:14px"><section><h2>Jam per minggu</h2>${x.has.acts ? cols(wk) + key(ORDER) : none(x, 'acts', 'Aktivitas')}</section>
  <section><h2>Rencana lawan kebiasaan</h2><table><thead><tr><th>Olahraga</th><th>7 hari ini</th><th>Rata-rata 4 minggu</th></tr></thead><tbody>${ORDER.slice(0, 4).map(s => `<tr><td>${NM[s]}</td><td>${n1(plan[s] || 0)} jam</td><td>${n1(avg(past.map(p => p[s] || 0)))} jam</td></tr>`).join('')}</tbody></table></section></div>
  <section class="w"><div class="mon"><button data-mon="-1" aria-label="Bulan sebelumnya" ${ym <= CFG.since.slice(0, 7) ? 'disabled' : ''}>‹</button><h2>${['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'][mo - 1]} ${y}</h2><button data-mon="1" aria-label="Bulan berikutnya" ${ym >= t.slice(0, 7) ? 'disabled' : ''}>›</button></div>
  <div class="stats"><p><b>${n1(r.h)} jam</b><span class="dim">${r.days} hari latihan</span></p>${r.planned && ym >= x.from.slice(0, 7) ? `<p><b>${r.done} dari ${r.planned}</b><span class="dim">sesi jadi</span></p>` : ''}<p><b>${r.hard}</b><span class="dim">latihan berat</span></p>${r.nights >= 10 ? `<p><b>${jm(r.sleep)}</b><span class="dim">rata-rata tidur, ${r.nights} malam</span></p>` : ''}</div>
  ${r.planned && ym >= x.from.slice(0, 7) ? `<p>${fails.length ? `${monthDone ? 'Bulan berikutnya' : 'Kalau bulannya selesai sekarang, bulan depan'} jangan naik penuh: ${fails.join(' dan ')}.` : 'Syarat naik jam latihan kepenuhi.'}</p>` : ''}
  <div class="cal">${['S', 'S', 'R', 'K', 'J', 'S', 'M'].map(s => `<span>${s}</span>`).join('')}${'<i></i>'.repeat(first)}${Array.from({ length: len }, (_, i) => cell(`${ym}-${String(i + 1).padStart(2, '0')}`)).join('')}</div>
  <p><b>${dow(sel)} ${tgl(sel)}.</b> ${sa.map(a => `${NM[a.sport]} ${did(a)}`).join('. ')}${sa.length && sm.length ? '. ' : ''}${sm.map(e => `${esc(e.name)} ${sel < t ? 'lewat' : 'rencana'}`).join(', ')}${!sa.length && !sm.length ? 'Kosong.' : ''}</p></section>`;
}
function line(sets, days, h = 170) { // sets: [warna, nama, nilai[], putus]
  const W = innerWidth < 760 ? 340 : 600;
  const all = sets.flatMap(s => s[2]).filter(v => v != null), lo = Math.floor(Math.min(...all) / 5) * 5, hi = Math.ceil(Math.max(...all) / 5) * 5 || 1, X = i => 30 + i / (days.length - 1) * (W - 40), Y = v => 10 + (hi - v) / (hi - lo || 1) * (h - 40);
  const path = v => { let p = '', pen = 0; v.forEach((y, i) => { if (y == null) return; p += (pen ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(y).toFixed(1); pen = 1; }); return p; };
  return `<svg viewBox="0 0 ${W} ${h}" role="img" aria-label="${sets.map(s => `${s[1]} terakhir ${n0(s[2].filter(v => v != null).at(-1))}`).join(', ')}">${[lo, hi].map(v => `<line x1="30" x2="${W - 10}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="0" y="${Y(v) + 4}">${v}</text>`).join('')}${sets.map(s => `<path d="${path(s[2])}" fill="none" stroke="${s[0]}" stroke-width="2.5" ${s[3] ? 'stroke-dasharray="5 5"' : ''}/>`).join('')}<text x="30" y="${h - 6}">${typeof days[0] === 'string' ? tgl(days[0]) : days[0] + ' mnt'}</text><text x="${W - 10}" y="${h - 6}" text-anchor="end">${typeof days[0] === 'string' ? tgl(days.at(-1)) : n0(days.at(-1)) + ' mnt'}</text></svg>`;
}
function race(x, S, t) {
  const G = CFG.goal, w = x.well.filter(v => v.day >= add(t, -84) && v.day <= t && v.fit != null), l = w.at(-1), old = w.find(v => v.day >= add(t, -28));
  const from = S.far ? CFG.since : add(t, -35), best = CFG.lanes.map(([sp, goal]) => [sp, goal, x.acts.filter(a => a.sport === sp && a.day >= from).sort((a, b) => b.m - a.m)[0]]);
  const weak = best.filter(b => (b[2]?.m || 0) < b[1]).map(b => NM[b[0]].toLowerCase()), rd = CFG.road.filter(r => r[0] >= t), open = S.road ?? 0;
  return `<section class="hero bike w"><p class="dim">Target di bawah 3:20, bagusnya ${G.target}</p><h1>${diff(t, G.date)} hari ke ${G.name}</h1><p>${G.note} Lu juga belum daftar.</p></section>
  <section><h2>${x.has.acts ? weak.length ? `Yang jaraknya belum sampai: ${weak.join(' dan ')}.` : 'Ketiga jarak lomba udah pernah lu tempuh.' : 'Seberapa siap'}</h2>${x.has.acts ? best.map(([sp, goal, a]) => `<div class="lane" ${k(sp)}><p><b>${NM[sp]}</b><span>${a ? km(a.m, sp) : 'belum ada'} dari ${km(goal, sp)}</span></p><div class="bar"><i style="width:${Math.min(100, (a?.m || 0) / goal * 100)}%"></i></div><p class="dim sm">${a ? tgl(a.day) + ', ' + jm(a.min) + (sp === 'swim' ? ', masih pakai istirahat' : '') : ''}</p></div>`).join('') + `<div class="seg"><button data-far="" ${pr(!S.far)}>5 minggu</button><button data-far="1" ${pr(S.far)}>Sejak September</button></div>` : none(x, 'acts', 'Aktivitas')}</section>
  <section><h2>Dari mana 3:15 itu</h2><table><thead><tr><th>Bagian</th><th>Pernah</th><th>Jatah</th></tr></thead><tbody>${CFG.proof.map(p => `<tr><td>${p[0]}<br><span class="dim sm">${p[2]}</span></td><td>${p[1]}</td><td>${p[3]}</td></tr>`).join('')}<tr class="tot"><td>Total</td><td>${CFG.total[0]}</td><td>${CFG.total[1]}</td></tr></tbody></table><p class="dim sm">"Pernah" itu badan segar dan dipisah. Di lomba semuanya nyambung dan panas. 3:20 realistis, 3:15 butuh hampir semua bagian bagus.</p></section>
  <section><h2>Jalannya</h2><ol class="road">${rd.map((r, i) => `<li class="${r[3] ? 'big' : ''}"><button data-road="${i}" aria-expanded="${i === open}"><i class="dot"></i><b style="font-weight:600">${r[1]}</b><span class="dim">${r[3] ? '± ' : ''}${tgl(r[0])}, ${diff(t, r[0])} hari</span></button>${i === open ? `<p>${r[2]}</p>` : ''}</li>`).join('')}</ol></section>
  <section class="w"><h2>${l ? `Kebugaran ${n1(l.fit)}, ${!old || Math.abs(l.fit - old.fit) < 1.5 ? 'datar' : l.fit > old.fit ? 'naik' : 'turun'} sebulan ini` : 'Kebugaran lawan capek'}</h2>${l ? line([['var(--dim)', 'Capek', w.map(v => v.tired), 1], ['var(--run)', 'Kebugaran', w.map(v => v.fit)]], w.map(v => v.day)) + `<p class="key"><span><i class="dot" ${k('run')}></i>Kebugaran</span><span>Putus-putus: capek ${n1(l.tired)}</span><span>Data ${tgl(l.day)}</span></p><p class="dim sm">Yang dicari: garis hijau naik pelan, 3 sampai 5 angka per bulan. Rencana yang gak dijalanin kadang ikut kehitung di Intervals, jadi jangan dibaca per hari.</p>` : none(x, 'well', 'Kebugaran')}</section>`;
}
function sport(x, S, t) {
  const sp = S.sport || 'run', a = x.acts.filter(v => v.sport === sp).sort((p, q) => (q.day + q.time).localeCompare(p.day + p.time)), cap = { run: CFG.easyRun, bike: CFG.easyBike }[sp];
  const seg = `<div class="seg w">${['run', 'bike', 'swim', 'gym'].map(s => `<button data-sport="${s}" ${pr(s === sp)}>${NM[s]}</button>`).join('')}</div>`;
  if (!x.has.acts) return seg + `<section class="w">${none(x, 'acts', 'Aktivitas')}</section>`;
  if (!a.length) return seg + `<section class="w"><p>Belum ada ${NM[sp].toLowerCase()} sejak ${tgl(CFG.since)}.</p></section>`;
  const ago = diff(a[0].day, t), rec = a.filter(v => v.min >= 10 && v.hr).slice(0, 10).reverse(), top = f => a.filter(f[1]).sort((p, q) => f[2](q) - f[2](p))[0];
  const recs = (sp === 'gym' ? [['Paling lama', () => 1, v => v.min, v => jm(v.min)]] : [['Terjauh', v => v.m, v => v.m, v => km(v.m, sp)], ['Paling lama', () => 1, v => v.min, v => jm(v.min)], [{ run: 'Tercepat, 5 km ke atas', bike: 'Tercepat, 15 km ke atas', swim: 'Tercepat, 1 km ke atas' }[sp], v => v.m >= { run: 5000, bike: 15000, swim: 1000 }[sp], v => v.speed, v => ms(v.speed, sp)]]).map(f => [f[0], top(f), f[3]]).filter(r => r[1]);
  return seg + `<section><h2>${ago > 7 ? `Udah ${ago} hari gak ${sp === 'gym' ? 'ke gym' : NM[sp].toLowerCase()}.` : `Terakhir ${dow(a[0].day)} ${tgl(a[0].day)}`}</h2>${rec.length > 1 ? cols(rec.map(v => ({ parts: [[cap && v.hr > cap ? 'var(--warn)' : `var(--${sp})`, Math.max(v.hr - 90, 4)]], tip: `${tgl(v.day)}: HR rata-rata ${n0(v.hr)}, ${jm(v.min)}` })), 120) : ''}<p class="dim sm">HR rata-rata tiap sesi, batang mulai dari 90.${cap ? ` Kuning lewat batas santai ${cap}.` : ''}</p></section>
  <section><h2>Rekor sejak ${tgl(CFG.since)}</h2><table><tbody>${recs.map(r => `<tr><td>${r[0]}<br><span class="dim sm">${tgl(r[1].day)}</span></td><td>${r[2](r[1])}</td></tr>`).join('')}</tbody></table></section>
  <section class="w"><h2>Tiap sesi</h2><div>${a.slice(0, S.more ? 60 : 8).map(v => `<button class="row" data-act="${esc(v.id)}" aria-expanded="${S.act === v.id}"><i class="dot" ${k(sp)}></i><span>${dow(v.day)} ${tgl(v.day)}<br><span class="dim sm">${jm(v.min)}${v.hr ? ', HR ' + n0(v.hr) : ''}</span></span><span>${v.m ? km(v.m, sp) : ''}<br><span class="dim sm">${ms(v.speed, sp)}</span></span></button>${S.act === v.id ? `<div style="padding:4px 0 16px">${detail(x.streams[v.id], sp)}</div>` : ''}`).join('')}</div>${a.length > 8 && !S.more ? '<button data-more="1">Tampilin semua</button>' : ''}</section>`;
}
function detail(s, sp) {
  if (!s) return '<p class="dim">Narik detail sesi…</p>'; if (s.err) return `<p>${esc(s.err)}</p>`;
  const g = n => s.find(v => v.type === n)?.data, t = g('time')?.map(v => Math.round(v / 60)), hr = g('heartrate'), v = g('velocity_smooth');
  if (!t?.length || (!hr && !v)) return '<p class="dim">Sesi ini gak punya rekaman detik per detik.</p>';
  return `${hr ? `<p><b>Detak jantung</b> <span class="dim">tertinggi ${Math.max(...hr.filter(Boolean))}</span></p>${line([['#f07b7b', 'Detak jantung', hr.map(z => z || null)]], t, 150)}` : ''}${v && sp !== 'gym' ? `<p><b>Kecepatan</b> <span class="dim">km/jam</span></p>${line([[`var(--${sp})`, 'Kecepatan', v.map(z => z == null ? null : z * 3.6)]], t, 130)}` : ''}`;
}
function bodyTab(x, S, t) {
  const sl = Object.entries(x.sleep || {}).filter(e => e[0] > add(t, -30) && e[0] <= t).sort(), m = sl.map(e => e[1].min), w = x.well.filter(v => v.day > add(t, -42) && v.day <= t), h = w.filter(v => v.hrv).at(-1), r = w.filter(v => v.rhr).at(-1);
  const wk = avg(m.slice(-7)), mo = avg(m), short = m.filter(v => v < CFG.sleepShort).length;
  return badan(x, t).replace('<section>', '<section class="w">') + `<section class="w"><h2>${sl.length ? `Tidur rata-rata ${jm(mo)}, ${sl.length} malam` : 'Tidur 30 malam'}</h2>${sl.length ? cols(sl.map(([d, v]) => ({ parts: [[v.min < CFG.sleepShort ? 'var(--warn)' : 'var(--swim)', v.min]], tip: `Bangun ${tgl(d)}: ${jm(v.min)}${v.nap ? ', tidur siang ' + jm(v.nap) : ''}${v.score ? ', skor ' + v.score : ''}` }))) + `<p>Seminggu terakhir ${jm(wk)}. ${short} malam di bawah 6 jam (kuning). Buat naik jam latihan, rata-ratanya harus 6 jam 30.</p>` : none(x, 'sleep', 'Tidur dari COROS')}</section>
  <section><h2>HRV ${h ? n0(h.hrv) + ' ms' : ''}</h2>${h ? line([['var(--gym)', 'HRV', w.map(v => v.hrv)]], w.map(v => v.day)) + `<p class="dim sm">Data ${tgl(h.day)}. Cuma info, gak ngubah latihan harian.</p>` : none(x, 'well', 'HRV')}</section>
  <section><h2>Resting HR ${r ? r.rhr : ''}</h2>${r ? line([['#f07b7b', 'Resting HR', w.map(v => v.rhr)]], w.map(v => v.day)) + `<p class="dim sm">Data ${tgl(r.day)}. Dibaca di rekap bulanan.</p>` : none(x, 'well', 'Resting HR')}</section>`;
}
globalThis.REASONS = WHY;
globalThis.VIEW = { 'hari-ini': today, minggu: week, lomba: race, olahraga: sport, badan: bodyTab, tgl, dow, says, esc };
}
