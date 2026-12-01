---
type: knowledge
status: active
updated: 2026-12-01
claude_project: PROGREZ
tags: [work, progrez, jira, automation, smart-values, scriptrunner]
---
# Jira Automation: initiator vs comment author + validasi field = initiator

Dari chat "Initiator komen di Jira" (19 Nov 2026), konteks space PRES.

## Siapa yang komen
Pakai `{{comment.author}}`, bukan `{{initiator}}`. Kalau komen dibuat rule lain, initiator = Automation for Jira.
```
{{comment.author.displayName}}
{{comment.author.accountId}}
{{comment.author.emailAddress}}   // bisa kosong kalau email visibility di-hide
{{comment.internal}}              // true = internal note
{{initiator.displayName}}
```
Logic selalu pakai **accountId**.

Customer atau agent? Advanced compare: `{{comment.author.accountId}}` equals `{{issue.reporter.accountId}}` → true = customer (Reporter = pelamar di PRES). Agent: User condition → Comment author → is in role Service Desk Team.

Debug (Log action):
```
author={{comment.author.displayName}} | id={{comment.author.accountId}} | initiator={{initiator.displayName}} | internal={{comment.internal}}
```
JQL native nggak punya "commented by". ScriptRunner Enhanced Search `issueFunction in commented("by <accountId>")` belum dites di Cloud.

## Field A harus = initiator
Advanced compare:
- Single user: `{{issue.Field A.accountId}}` equals `{{initiator.accountId}}`
- Multi user: `{{issue.Field A.accountId}}` contains `{{initiator.accountId}}`
- Text (email): `{{issue.Field A.trim().toLowerCase()}}` equals `{{initiator.emailAddress.toLowerCase()}}`
- JQL condition: `"Field A" = "{{initiator.accountId}}"` atau `cf[10050] = "{{initiator.accountId}}"`

Automation jalan **setelah** save, jadi nggak bisa block. Opsi:
1. **Block di transition** (ScriptRunner Cloud Script Validator, Jira expression):
   - Single: `issue.customfield_10050 != null && issue.customfield_10050.accountId == user.accountId`
   - Multi: `issue.customfield_10050 != null && issue.customfield_10050.some(u => u.accountId == user.accountId)`
   - Error: `Field A harus diisi dengan nama Anda sendiri.` Validator cuma jalan saat transition.
2. **Revert lewat automation:** Field value changed → compare `{{issue.Field A.accountId}}` != `{{initiator.accountId}}` → Edit Field A = `{{fieldChange.from}}` + internal comment.
3. **Paling clean (rekomendasi kalau Field A selalu = pembuat):** Work item created → Field A = `{{initiator.accountId}}`, sembunyikan/kunci field-nya.

`customfield_10050` = contoh ID, ganti sesuai site.

## Open
- [ ] Site mana + tipe Field A belum dijawab di chat (menentukan ScriptRunner tersedia atau tidak).

## Log
- 2026-12-01: note created from PROGREZ chat export.
