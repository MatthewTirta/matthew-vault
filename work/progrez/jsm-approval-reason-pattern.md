---
type: knowledge
status: active
updated: 2026-12-01
claude_project: PROGREZ
tags: [work, progrez, jsm, approval, automation, pattern]
---
# JSM Cloud: wajib alasan saat Approve/Decline (pattern)

Kasus client (Nov 2026, client tidak disebut di chat): approver yang approve/decline lewat email harus kasih alasan.

## Fakta
- **JSM Cloud native tidak bisa** maksa comment/field sebelum keputusan approval. Approval transition bypass validator dan transition screen, approver bisa action dari portal, email, atau agent view.
- Feature request (bisa di-vote client): JSDCLOUD-10842 (mandatory comment for approval via email), JSDCLOUD-6989 (screens on Approve/Deny), JRACLOUD-96793 (popup mandatory comment/field).
- **Data Center**: comments for approvals ada sejak JSM DC 5.7 (20 Mar 2023), approver dapat transition screen setelah Approve/Decline.

## Rekomendasi (Cloud) — belum dikonfirmasi client
- **Decline → wajib alasan, non-blocking buat approver:** Decline masuk status perantara `Pending Decline Reason` → email ke approver "balas email ini dengan alasan" → reply jadi comment → automation copy `{{comment.body}}` ke field Decline Reason + transition ke Declined. **Anti-stuck:** timeout 24 jam (atau 2 hari kerja) → tetap Declined dengan alasan "Alasan tidak diberikan oleh approver."
- **Approve → opsional, tidak ngeblok:** langsung lanjut, approver dapat email "jika ada catatan, balas email ini", reply dicatat ke field Approval Note.
- Request type yang butuh audit (finance, akses sistem): versi blocking `Pending Approval Note` dengan timeout 4–8 jam.
- Multi-approver ("all must approve"): email minta alasan dikirim ke semua di field Approvers.
- Tes dulu: reply email approver masuk sebagai comment cuma kalau approver punya akses ke request dan email channel aktif.
- Framing ke client: di Cloud "wajib alasan" dan "zero effort" nggak bisa dua-duanya. Opsi: (1) versi di atas, (2) native polos, (3) marketplace app (mis. Herzum Approval, belum terbukti support mandatory comment).
- Verdict: Cloud **adopt** opsi status perantara; app **revisit** kalau client mau bayar.

## Open items
- [ ] Konfirmasi site client Cloud atau DC.
- [ ] Kalau Cloud: tulis 3 automation rule + pesan ke client (Bahasa Indonesia formal). Ditawarkan, belum dikerjakan.

## Log
- 2026-12-01: note created from chat "JSM approval reasons" (19 Nov 2026).
