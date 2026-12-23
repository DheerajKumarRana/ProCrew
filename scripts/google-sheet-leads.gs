/**
 * Snapp website leads -> Google Sheet
 *
 * Paste this whole file into the sheet's Apps Script editor
 * (Extensions > Apps Script), replace SECRET below, then deploy it as a Web app.
 * Use the same SECRET as LEADS_SHEET_SECRET in the website's environment variables.
 *
 * This file lives in a public repo: never commit the real secret here.
 */

const SECRET = "PASTE-YOUR-SECRET-HERE";
const TAB_NAME = "Leads"; // created automatically if missing
const HEADERS = ["Date & Time", "Name", "Email", "Website", "Service", "Budget", "Message", "Status"];

function doPost(e) {
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (d.secret !== SECRET) return reply({ ok: false, error: "unauthorised" });

    const lock = LockService.getScriptLock();
    lock.waitLock(10000); // two enquiries at once never overwrite each other
    try {
      const sheet = getSheet();
      sheet.appendRow([
        Utilities.formatDate(new Date(), "Asia/Kolkata", "dd MMM yyyy, hh:mm a"),
        clean(d.name),
        clean(d.email),
        clean(d.website),
        clean(d.service),
        clean(d.budget),
        clean(d.message),
        "New",
      ]);
    } finally {
      lock.releaseLock();
    }
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  }
}

// Opening the /exec URL in a browser shows this, so you can tell the deploy works.
function doGet() {
  return reply({ ok: true, message: "Snapp leads endpoint is live." });
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(TAB_NAME);
  if (!sheet) sheet = ss.insertSheet(TAB_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold").setBackground("#FF6600").setFontColor("#FFFFFF");
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(7, 380);
  }
  return sheet;
}

// Text only, trimmed, and never run as a formula (a value starting with = + - @
// could otherwise execute inside the sheet).
function clean(v) {
  const s = String(v == null ? "" : v).trim().slice(0, 5000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Optional: run this once from the editor (select testLead > Run) to check
// that a row appears in the "Leads" tab.
function testLead() {
  doPost({ postData: { contents: JSON.stringify({ secret: SECRET, name: "Test Lead", email: "test@example.com", website: "example.com", service: "Website", budget: "Not sure yet", message: "Testing the Snapp leads sheet." }) } });
}
