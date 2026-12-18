/**
 * ═══════════════════════════════════════════════════════════════════════
 * SCRIPTRUNNER — PBE Comment Handler v5 (Approval by Comment)
 * ═══════════════════════════════════════════════════════════════════════
 *
 * Trigger : Listener comment_created, comment_updated (PBE Request)
 *
 * Perubahan v5 vs v4:
 *   1. Tambah case "Approval User 0" (Report 0):
 *      - normal              → transisi 2  (Approval User 1)
 *      - R1 == R2 / rep == R1 → transisi 29 (Approval Report 2 / skip ke AU2)
 *   2. "Approval User 2" untuk flow baru non-NH (Report 0 terisi & bukan
 *      New Headcount) → transisi 8 (Verify PBE Proposal), bukan ke AU3.
 *      NH / tiket lama (Report 0 kosong) tetap → transisi 4 (AU3).
 *
 * Transition IDs (PBE Workflow):
 *   2  = Approval User 1        3  = Approval User 2
 *   4  = Approval User 3        8  = Check & Verify PBE Proposal
 *   10 = APPROVAL HR → next     13 = Approve PBE Proposal → next
 *   23 = Cancel                 26 = Confirmed (dari Need Confirmation)
 *   29 = Approval Report 2 (skip ke AU2)
 * ═══════════════════════════════════════════════════════════════════════
 */

// USER_TOKEN, TOKEN, URL_KAPIWA, USERNAME_KAPIWA, PASSWORD_KAPIWA — dari Script Variable ScriptRunner

ADMIN_GROUP = "120363426245432540@g.us"

def sendWA(String key, String target, String msg) {
    def dt = new Date().format("yyyy-MM-dd HH:mm:ss")
    try {
        post(URL_KAPIWA)
            .header('Content-Type', 'application/json')
            .basicAuth(USERNAME_KAPIWA, PASSWORD_KAPIWA)
            .body([key: [type:"JSON", data:"whatsapp_notification"],
                   value: [type:"JSON", data: [idapp:"JIRA-IHS", id:key, sent_to:target, message:msg, datetime:dt]]])
            .asJson()
    } catch (Exception e) { logger.error("❌ WA gagal: ${e.message}") }
}

def notifyError(String key, String msg) {
    logger.error("❌ [${key}] ${msg}")
    sendWA(key, ADMIN_GROUP, "⚠️ *PBE COMMENT HANDLER v5 ERROR*\n\n${key}\n${msg}")
}

def doTransition(String key, String transId, String log = "") {
    def resp = post("/rest/api/3/issue/${key}/transitions")
        .header('Content-Type', 'application/json')
        .basicAuth(USER_TOKEN, TOKEN)
        .body([transition: [id: transId]]).asString()
    if (resp.status >= 400) logger.warn("⚠️ Transisi ${transId} gagal [${key}]: ${resp.body}")
    else if (log) logger.info("✅ [${key}] ${log}")
    return resp
}

def doTransitionOrAlert(String key, String transId, String log) {
    def resp = doTransition(key, transId, log)
    if (resp.status >= 400) notifyError(key, "Gagal transisi ${transId} (${log}): ${resp.body}")
    return resp
}

try {

    def issueKey = issue.key

    sleep(3000)

    def issueData = get("/rest/api/2/issue/${issueKey}")
        .header('Content-Type', 'application/json')
        .basicAuth(USER_TOKEN, TOKEN)
        .asObject(Map).body

    def commentData = get("rest/api/2/issue/${issueKey}/comment")
        .basicAuth(USER_TOKEN, TOKEN)
        .asObject(Map).body

    // Guard: hanya PBE Request
    if (issueData.fields.issuetype.name != "PBE Request") return

    // Guard: harus ada comment
    def comments = commentData?.comments
    if (!comments || comments.isEmpty()) return

    def statusName    = issueData.fields.status.name
    def reporterId    = issueData.fields.reporter.accountId
    def needApproveBy = issueData.fields.customfield_10078?.accountId

    def last   = comments[-1]
    def body   = last.body
    def author = last.author.accountId

    // Deduplicate comment dari email reply
    if (comments.size() >= 2) {
        def prev = comments[-2]
        def lastCreated = Date.parse("yyyy-MM-dd'T'HH:mm:ss", last.created?.take(19))
        def prevCreated = Date.parse("yyyy-MM-dd'T'HH:mm:ss", prev.created?.take(19))
        def diffSeconds = Math.abs((lastCreated.time - prevCreated.time) / 1000)
        if (prev.author.accountId == author && prev.body == body && diffSeconds < 60) {
            logger.info("⏭️ [${issueKey}] Duplikat comment (selisih ${diffSeconds}s). Skip.")
            return
        }
    }

    // Retry kalau needApproveBy belum ter-update
    if (author != needApproveBy && author != reporterId) {
        sleep(3000)
        issueData = get("/rest/api/2/issue/${issueKey}")
            .header('Content-Type', 'application/json')
            .basicAuth(USER_TOKEN, TOKEN)
            .asObject(Map).body
        needApproveBy = issueData.fields.customfield_10078?.accountId
    }

    def hasApprove = (body =~ /(?i)\b(approve|approved|renewal)\b/).find()
    def hasReject  = (body =~ /(?i)\b(reject|rejected|termination)\b/).find()
    def hasCancel  = (body =~ /(?i)\b(cancel|cancle)\b/).find()

    def isApproved  = hasApprove && (author == needApproveBy)
    def isRejected  = hasReject && !hasApprove && (author == needApproveBy)
    def isCancelled = hasCancel && !hasApprove && (author == reporterId)

    // Reject / Cancel berlaku di semua status
    if (isRejected || isCancelled) {
        doTransition(issueKey, "23", "${isRejected ? 'Rejected' : 'Cancelled'} di ${statusName}")
        return
    }

    if (!isApproved) return

    // Guard double-trigger
    def freshData = get("/rest/api/2/issue/${issueKey}?fields=status")
        .header('Content-Type', 'application/json')
        .basicAuth(USER_TOKEN, TOKEN)
        .asObject(Map).body
    def freshStatus = freshData.fields.status.name
    if (freshStatus != statusName) {
        logger.info("⏭️ [${issueKey}] Status sudah berubah (${statusName} → ${freshStatus}). Skip.")
        return
    }

    // v5: deteksi flow baru non-NH & kondisi skip R2
    def report0Id      = issueData.fields.customfield_16237?.accountId
    def category       = issueData.fields.customfield_14936?.value
    def isNewFlowNonNH = (report0Id && category && category != "New Headcount") as boolean

    def r1Id     = issueData.fields.customfield_14942?.accountId
    def r2Id     = issueData.fields.customfield_14943?.accountId
    def skipToR2 = (r1Id && (r1Id == r2Id || r1Id == reporterId)) as boolean

    // Routing approve berdasarkan status (if/else, bukan switch)
    if (statusName == "Approval User 0") {
        if (skipToR2) {
            doTransitionOrAlert(issueKey, "29", "Approval User 0 → Approval User 2 (skip)")
        } else {
            doTransitionOrAlert(issueKey, "2", "Approval User 0 → Approval User 1")
        }
    } else if (statusName == "Approval User 1") {
        doTransition(issueKey, "3", "Approval User 1 → Approval User 2")
    } else if (statusName == "Need Confirmation") {
        doTransition(issueKey, "26", "Need Confirmation → Confirmed")
    } else if (statusName == "Approval User 2") {
        if (isNewFlowNonNH) {
            doTransitionOrAlert(issueKey, "8", "Approval User 2 → Verify PBE Proposal (non-NH)")
        } else {
            doTransition(issueKey, "4", "Approval User 2 → Approval User 3")
        }
    } else if (statusName == "Approval User 3") {
        doTransition(issueKey, "8", "Approval User 3 → Verify PBE Proposal")
    } else if (statusName == "Approve PBE Proposal") {
        doTransition(issueKey, "13", "Approve PBE Proposal → next")
    } else if (statusName == "APPROVAL HR") {
        doTransition(issueKey, "10", "APPROVAL HR → next")
    }

} catch (Exception e) {
    notifyError(issue.key, "Exception: ${e.message}")
}
