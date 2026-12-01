---
type: knowledge
status: active
updated: 2026-12-01
claude_project: PROGREZ
source: Claude Project PROGREZ knowledge doc `claude/jsm-automation-add-customer-portal-login.md` (last verified 29 Oct 2026)
tags: [work, progrez, jsm, automation, hr-system]
---
# JSM Cloud: Customer dari Automation + Login Portal (kasus PRES, progrezdev)

Last verified: 29 Oct 2026. Dipakai di [[hr-system-rec-pres]].

## Setup
- REC (Jira space): saat Application pindah ke **Screening** → automation buat work item di **PRES** (service space) + add pelamar sebagai customer.
- Target: pelamar login ke portal TANPA public sign-up (kalau sign-up dibuka, siapa pun bisa bikin akun).

## Yang terbukti jalan
- Sign-up OFF + automation **Add service space customer** + pelamar pakai **Forgot your password?** di portal → bisa set password dan request-nya langsung kelihatan.

## Gotchas (penting)
1. **Automation tidak kirim invitation email.** Customer yang dibuat via "Add service space customer" tidak dapat invite, walaupun notifikasi Customer invited aktif (JSDCLOUD-14353, unresolved). REST API create customer juga tidak kirim invite. Workaround: action **Send email** setelah add customer, isinya link portal + instruksi Forgot password.
2. **Portal-only customer tidak muncul di Directory > Users.** Cek di admin.atlassian.com > Apps > [site] > Jira Service Management > **Portal-only customers** (search pakai email, bukan nama).
3. **Jangan DELETE customer untuk testing/cleanup.** Delete portal-only customer = grace period 14 hari, email itu tidak bisa di-invite ulang selama periode itu. Setelah itu yang kebentuk akun baru tanpa relasi ke akun lama.
   - Gejala: portal cuma kasih opsi Sign up (bukan reset), dan setelah sign up request lama tidak kelihatan karena Reporter masih nunjuk akun lama.
   - Pakai **Revoke access** kalau mau blok sementara (bisa di-grant ulang, referensi tetap).
4. Duplicate account (portal-only + Atlassian account email sama) → user tidak bisa login / tidak lihat request. Fix: **Migrate to Atlassian account** di Portal-only customers.

## Config yang direkomendasikan
- Settings > Jira apps > Jira Service Management > **Customer access**: Don't allow customers to create accounts.
- PRES > Space settings > Customer permissions: hanya customer yang ditambahkan agent/admin.
- Rule REC: Trigger transitioned to Screening → Add service space customer (email pelamar) → Create work item PRES (Reporter = pelamar) → Send email (link portal + langkah Forgot password).

## Cabut akses otomatis saat Done
Tidak ada action native untuk remove/revoke customer. Pakai **Send web request**.

**Opsi A (recommended): remove dari PRES saja**
- Customer tetap ada di site, cuma kehilangan akses ke PRES. Kalau apply lagi, "Add service space customer" tinggal nambahin akun lama (password lama tetap jalan).
- Syarat: PRES customer permission = hanya customer yang ditambahkan agent/admin.
- Rule (scope PRES): Work item transitioned → Done → Send web request
  - `DELETE https://progrezdev.atlassian.net/rest/servicedeskapi/servicedesk/{serviceDeskId}/customer`
  - Headers: `Authorization: Basic <base64 email:api_token>`, `Content-Type: application/json`, `X-ExperimentalApi: opt-in`
  - Body: `{"accountIds": ["{{issue.reporter.accountId}}"]}`
  - serviceDeskId: `GET /rest/servicedeskapi/servicedesk`, cari projectKey PRES.
- Efek: customer juga tidak bisa lihat riwayat request di PRES.

**Opsi B: revoke portal-only access (site-level)**
- `PUT /rest/servicedeskapi/customer/user/{accountId}/revoke-portal-only-access`
- Butuh token dari akun **site-admin**. Hanya untuk portal-only account. Re-grant manual di Admin. Pakai hanya kalau memang harus blok total.

**Catatan:** API token Atlassian ada masa berlaku, pakai akun service/admin dan catat tanggal expiry. Simpan token di header rule, jangan di smart value yang ke-log. (Token-nya sendiri: stored in the automation rule header on the site, bukan di vault.)

## Alternatif selain "reset password"
1. **Password sementara dari admin:** bisa, tapi MANUAL. Org admin > Apps > [site] > Jira Service Management > Portal-only customers > ••• > Change password. Tidak ada REST API untuk set password customer (JSDCLOUD-5695 ditutup sebagai duplikat JSDCLOUD-8533). Tidak bisa diotomasi, dan kirim password via email = risiko keamanan. Skip untuk volume pelamar.
2. **Invite manual (pelamar bikin password sendiri):** PRES > Customers > Add customers → invite email native dengan link set nama + password. Tidak bisa via automation (invite tidak terkirim). Kalau pakai ini, automation JANGAN add customer duluan (customer existing tidak di-invite ulang).
3. **Buka sign-up tapi kunci PRES:** orang luar bisa bikin akun di site tapi tidak bisa akses PRES. Masalahnya urutan: work item PRES dibuat sebelum akun ada, Reporter tidak bisa diisi, dan tidak ada trigger automation saat customer baru dibuat. Tidak direkomendasikan.
4. **Rekomendasi:** tetap mekanisme reset, tapi dikemas sebagai "Aktivasi Akun" di email automation. Secara UX sama dengan set password pertama kali.

## Testing tips
- Pakai email baru tiap test (Gmail plus alias: nama+test01@gmail.com).
- Kalau email test sudah ter-delete: tunggu 14 hari atau pakai email lain.

## Log
- 2026-12-01: exported verbatim from PROGREZ project knowledge doc (token placeholder only, no secrets).
- 2026-10-29: doc written/verified in chat "Automasi user Atlassian tidak masuk user management".
