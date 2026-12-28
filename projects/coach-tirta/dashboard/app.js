// Narik data, nyimpen pilihan layar, gambar ulang. Data lama tampil dulu, yang baru nyusul.
{
const $ = i => document.getElementById(i), m = $('m'), TABS = Object.keys(VIEW).slice(0, 5), WEEK = 6048e5;
const S = { tab: TABS.includes(location.hash.slice(1)) ? location.hash.slice(1) : TABS[0] };
const raw = {}, at = {}, err = {}, why = {}, streams = {}; let mcp = null, db = null, offs = [], t0 = DATA.day(new Date()), busy = 0, x = null;
const MSG = { server_not_connected: 'belum nyambung di akun Claude lu. Cek Settings, Connectors.', needs_reauth: 'minta login ulang. Buka Settings, Connectors di Claude.', approval_required: 'butuh izin lu. Pencet Tarik ulang.', not_in_manifest: 'belum lu izinin buat halaman ini.', blocked_by_policy: 'gak bisa dipakai di tampilan ini.', selection_required: 'ada dua sambungan bernama sama, pilih satu.', kepotong: 'ngirim data yang kepotong, jadi gak gw tampilin.', bentuk: 'ngirim data yang bentuknya berubah, jadi gak gw tampilin.', server_unavailable: 'lagi gak jawab.', rate_limited: 'lagi kebanyakan diminta. Tunggu semenit.' };
const DENY = ['server_not_connected', 'needs_reauth', 'blocked_by_policy', 'approval_required', 'not_in_manifest', 'held_export', 'consent_required'];
const F = 'id,start_date_local,type,distance,moving_time,average_speed,average_heartrate,icu_training_load,icu_hr_zones,icu_hr_zone_times,paired_event_id';
const jobs = () => { const { add } = DATA; return {
  events: ['Intervals ICU', 'list_events', { oldest: t0, newest: add(t0, 35) }, DATA.events],
  before: ['Intervals ICU', 'list_events', { oldest: add(t0, -35), newest: add(t0, -1) }, DATA.events],
  acts: ['Intervals ICU', 'api_get', { path: `/athlete/{athlete}/activities?oldest=${CFG.since}&newest=${t0}&fields=${F}` }, DATA.acts],
  well: ['Intervals ICU', 'get_wellness', { oldest: add(t0, -90), newest: t0 }, DATA.well],
  sleep: ['Coros', 'querySleepOverview', { days: 30 }, DATA.sleep],
}; };
function derive() {
  const plan = [...(raw.before || []), ...(raw.events || [])], acts = raw.acts || [], from = DATA.add(t0, -35), p = DATA.pair(plan, acts);
  p.plan.sort((a, b) => a.day.localeCompare(b.day));
  x = { ...p, extra: p.extra.filter(a => a.day >= from), acts, from, well: raw.well || [], sleep: raw.sleep, why, streams, err: { ...err, events: err.events || err.before }, has: { events: !!(raw.events && raw.before), acts: !!raw.acts, well: !!raw.well, sleep: !!raw.sleep } };
}
const hhmm = v => { const d = new Date(v); return `${DATA.day(d) === t0 ? '' : VIEW.tgl(DATA.day(d)) + ' '}${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
function fresh() {
  const g = ks => ks.every(k => at[k]) ? Math.min(...ks.map(k => at[k])) : 0, i = g(['events', 'before', 'acts', 'well']), c = g(['sleep']), bad = Object.keys(err).length, old = Math.min(i || Date.now(), c || Date.now()) < Date.now() - 216e5;
  $('fresh').textContent = !mcp && ready ? 'Halaman ini harus dibuka dari Claude biar bisa narik data.' : `COROS ${c ? hhmm(c) : 'belum masuk'}, Intervals ${i ? hhmm(i) : 'belum masuk'}${busy ? ', lagi narik yang baru…' : bad ? '. Ada yang gagal, ini data terakhir.' : ''}`;
  $('fresh').className = bad || old ? 'old' : ''; $('again').disabled = busy > 0;
}
function draw(top) {
  derive(); $('date').textContent = `${VIEW.dow(t0)} ${VIEW.tgl(t0)}`; fresh();
  const f = document.activeElement?.closest?.('#m button'), sig = f && JSON.stringify({ ...f.dataset });
  try { m.innerHTML = VIEW[S.tab](x, S, t0); } catch (e) { console.error(e); m.innerHTML = '<section class="w"><h2>Halaman ini gagal digambar</h2><p>Bilang ke gw di chat, sebutin tab yang mana.</p></section>'; }
  document.querySelectorAll('nav button').forEach(b => b.dataset.tab === S.tab ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  if (sig) [...m.querySelectorAll('button')].find(b => JSON.stringify({ ...b.dataset }) === sig)?.focus({ preventScroll: true });
  if (top) scrollTo(0, 0);
}
let ready = false, queued = 0; const soon = () => { if (!queued) queued = requestAnimationFrame(() => { queued = 0; draw(); }); };
function got(k, res) {
  try { raw[k] = jobs()[k][3](res); at[k] = res.cache?.storedAt || Date.now(); delete err[k]; } catch (e) { fail(k, e); }
}
function fail(k, e) {
  err[k] = `${k === 'sleep' ? 'COROS' : 'Intervals'} ${MSG[e?.code] || 'gagal kebaca.'}`;
  if (DENY.includes(e?.code)) { delete raw[k]; delete at[k]; }
}
function watch() {
  offs.forEach(f => f()); offs = [];
  for (const [k, [srv, tool, args]] of Object.entries(jobs())) {
    let first = true; busy++; const done = () => { if (first) { first = false; busy--; } }; setTimeout(() => { done(); fresh(); }, 90000);
    offs.push(mcp.watchTool(srv, tool, args, ev => { if (ev.type === 'data') { got(k, ev.result); if (!ev.result.cache?.revalidating) done(); } else { fail(k, ev.error); done(); } soon(); }, { cache: { staleTime: 3e5, gcTime: WEEK } }));
  }
  soon();
}
async function again() {
  if (!mcp) return; const js = jobs(), one = async k => { const [srv, tool, args] = js[k]; busy++; fresh(); try { got(k, await mcp.callTool(srv, tool, args, { cache: { refresh: true, staleTime: 3e5, gcTime: WEEK } })); } catch (e) { fail(k, e); } busy--; soon(); };
  await Promise.all([one('sleep'), (async () => { await one('events'); await Promise.all(['before', 'acts', 'well'].map(one)); })()]);
}
async function open(id) {
  if (!mcp || (streams[id] && !streams[id].err)) return; delete streams[id];
  const a = x.acts.find(v => v.id === id);
  try { streams[id] = DATA.rows(await mcp.callTool('Intervals ICU', 'get_activity_streams', { activity_id: id, types: 'time,heartrate,velocity_smooth', downsample: Math.max(5, Math.round((a?.min || 30) * 60 / 250)) }, { cache: { staleTime: WEEK, gcTime: WEEK } })); }
  catch (e) { streams[id] = { err: `Detail sesi gagal ditarik. Intervals ${MSG[e?.code] || 'gagal kebaca.'}` }; }
  soon();
}
async function because(gap, w) {
  const old = why[gap]; why[gap] = w; draw();
  try { if (!db) throw 0; await db.doc('alasan/' + gap).set({ gap, w, at: Date.now() }); } catch { if (old) why[gap] = old; else delete why[gap]; draw(); $('fresh').textContent = 'Alasannya gagal kesimpan. Coba lagi.'; }
}
const go = tab => { S.tab = tab; S.act = null; history.replaceState(null, '', '#' + tab); draw(true); };
document.querySelector('nav').addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(b.dataset.tab); });
$('again').onclick = again;
m.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.tip) { const c = b.parentElement; c.querySelectorAll('button').forEach(v => v.setAttribute('aria-pressed', v === b)); c.nextElementSibling.textContent = d.tip; return; }
  if (d.why) return because(d.gap, d.why);
  if (d.day) S.day = d.day; else if (d.cal) S.cal = d.cal; else if (d.sport) { S.sport = d.sport; S.act = S.more = null; } else if (d.more) S.more = 1;
  else if (d.mon) { const [y, mo] = (S.month || t0.slice(0, 7)).split('-').map(Number); S.month = DATA.day(new Date(y, mo - 1 + +d.mon, 1)).slice(0, 7); }
  else if ('far' in d) S.far = d.far; else if (d.road) S.road = S.road === +d.road ? -1 : +d.road;
  else if (d.act) { S.act = S.act === d.act ? null : d.act; if (S.act) open(S.act); }
  draw();
  if (d.day && b.closest('.strip')) m.querySelector('.hero')?.scrollIntoView({ block: 'nearest' });
});
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (TABS.includes(h) && h !== S.tab) go(h); });
document.addEventListener('visibilitychange', () => { const n = DATA.day(new Date()); if (!document.hidden && n !== t0) { t0 = n; S.day = null; if (mcp) watch(); draw(); } });
draw();
(async () => {
  try { mcp = await window.claude?.use?.('mcp') || null; } catch {}
  ready = true; if (mcp) watch(); else { ['events', 'acts', 'well', 'sleep'].forEach(k => err[k] = 'Buka halaman ini dari Claude, di app atau claude.ai, biar datanya bisa ditarik.'); draw(); }
  try { db = await window.claude?.use?.('db') || null; if (db) { (await db.collection('alasan').get()).docs.forEach(d => { const v = d.data(); if (v?.gap && REASONS.includes(v.w)) why[v.gap] = v.w; }); soon(); } } catch {}
})();
}
