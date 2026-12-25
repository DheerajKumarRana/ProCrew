/**
 * Snapp website -> Google Sheet
 *
 * Saves two kinds of rows:
 *   - Contact-form enquiries  -> the "Leads" tab
 *   - Job applications        -> one tab per role, e.g. "Careers - Video Editor"
 *   - Uploaded resumes        -> a "Snapp Resumes" folder in Drive, linked from the row
 *
 * Paste this whole file into the sheet's Apps Script editor
 * (Extensions > Apps Script), fill in SECRET (and SHEET_ID if the script was
 * created from script.google.com), then Deploy > Manage deployments >
 * pencil > Version: New version > Deploy.
 * The first time, select "setup" in the toolbar and click Run, then Allow, so the
 * script can save resumes to your Drive.
 * Use the same SECRET as LEADS_SHEET_SECRET in the website's environment variables.
 *
 * This file lives in a public repo: never commit the real secret here.
 */

const SECRET = "PASTE-YOUR-SECRET-HERE";
const SHEET_ID = ""; // the long ID from the sheet's URL; leave empty if the script was opened from the sheet
const TAB_NAME = "Leads"; // created automatically if missing
const RESUME_FOLDER = "Snapp Resumes"; // Drive folder for uploaded resumes
const HEADERS = ["Date & Time", "Name", "Email", "Website", "Service", "Budget", "Message", "Status"];

function doPost(e) {
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (d.secret !== SECRET) return reply({ ok: false, error: "unauthorised" });

    const lock = LockService.getScriptLock();
    lock.waitLock(10000); // two submissions at once never overwrite each other
    try {
      if (d.type === "application") saveApplication(d);
      else saveLead(d);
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

/* ───────────── Contact-form enquiries ───────────── */

function saveLead(d) {
  const sheet = getTab(TAB_NAME, HEADERS);
  if (sheet.getLastRow() === 1) sheet.setColumnWidth(7, 380);
  sheet.appendRow([now(), clean(d.name), clean(d.email), clean(d.website), clean(d.service), clean(d.budget), clean(d.message), "New"]);
}

/* ───────────── Job applications ───────────── */

// Each role gets its own tab. Columns come from the form's questions, so a
// question added on the website later simply becomes a new column here.
function saveApplication(d) {
  const cols = (Array.isArray(d.columns) ? d.columns : []).slice(0, 60);
  const tab = String(d.tab || "Careers").replace(/[^\w &\-]/g, "").slice(0, 80) || "Careers";
  const header = (c) => String(c.header || "").slice(0, 80);

  const wanted = ["Date & Time"].concat(cols.map(header), ["Status"]);
  const sheet = getTab(tab, wanted);

  let headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String);
  const missing = wanted.filter((h) => headers.indexOf(h) === -1);
  if (missing.length) {
    sheet.getRange(1, headers.length + 1, 1, missing.length).setValues([missing]);
    headers = headers.concat(missing);
    styleHeader(sheet, headers.length);
  }

  const values = {};
  cols.forEach((c) => (values[header(c)] = clean(c.value)));

  // Resumes are saved to Drive (private to you), and the sheet gets the link.
  (Array.isArray(d.files) ? d.files : []).slice(0, 3).forEach((f) => {
    const bytes = Utilities.base64Decode(String(f.data || ""));
    const blob = Utilities.newBlob(bytes, String(f.mimeType || "application/octet-stream"), String(f.name || "Resume").slice(0, 120));
    values[header(f)] = resumeFolder().createFile(blob).getUrl();
  });
  sheet.appendRow(headers.map((h) => (h === "Date & Time" ? now() : h === "Status" ? "New" : values[h] || "")));
}

/* ───────────── Helpers ───────────── */

function resumeFolder() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty("RESUME_FOLDER_ID");
  if (id) {
    try {
      return DriveApp.getFolderById(id);
    } catch (e) {
      /* folder was deleted: make a new one below */
    }
  }
  const found = DriveApp.getFoldersByName(RESUME_FOLDER);
  const folder = found.hasNext() ? found.next() : DriveApp.createFolder(RESUME_FOLDER);
  props.setProperty("RESUME_FOLDER_ID", folder.getId());
  return folder;
}

// Run once from the editor (select setup > Run > Allow) to give the script Drive access.
function setup() {
  Logger.log("Resumes will be saved in: " + resumeFolder().getUrl());
}

function book() {
  return SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
}

function getTab(name, headers) {
  const ss = book();
  const sheet = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    styleHeader(sheet, headers.length);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function styleHeader(sheet, count) {
  sheet.getRange(1, 1, 1, count).setFontWeight("bold").setBackground("#FF6600").setFontColor("#FFFFFF");
}

function now() {
  return Utilities.formatDate(new Date(), "Asia/Kolkata", "dd MMM yyyy, hh:mm a");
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

// Optional: select testLead or testApplication > Run to check rows appear.
function testLead() {
  saveLead({ name: "Test Lead", email: "test@example.com", website: "example.com", service: "Website", budget: "Not sure yet", message: "Testing the Snapp leads sheet." });
}
function testApplication() {
  saveApplication({ tab: "Careers - Test", columns: [{ header: "Name", value: "Test Applicant" }, { header: "Email", value: "test@example.com" }] });
}
