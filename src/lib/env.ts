// Server-only configuration, read from .env.local (see .env.example).
import "server-only";

const bool = (v: string | undefined) => v === "1" || v?.toLowerCase() === "true";

export const env = {
  smtp: {
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 465),
    user: process.env.SMTP_USER || "",
    pass: process.env.SMTP_PASS || "",
  },
  imap: {
    host: process.env.IMAP_HOST || "imap.gmail.com",
    port: Number(process.env.IMAP_PORT || 993),
    user: process.env.IMAP_USER || process.env.SMTP_USER || "",
    pass: process.env.IMAP_PASS || process.env.SMTP_PASS || "",
  },
  senderName: process.env.SENDER_NAME || "Dheeraj Kumar Rana",
  // Where contact-form enquiries are delivered.
  ownerEmail: process.env.OWNER_EMAIL || process.env.SMTP_USER || "",
  // Google Apps Script web app that appends each enquiry to the leads sheet.
  leadsSheet: {
    url: process.env.LEADS_SHEET_URL || "",
    secret: process.env.LEADS_SHEET_SECRET || "",
  },
  outreachEnabled: bool(process.env.OUTREACH_ENABLED),
  dashboardPassword: process.env.DASHBOARD_PASSWORD || "",
  authSecret: process.env.AUTH_SECRET || "",
  dbPath: process.env.OUTREACH_DB_PATH || "data/outreach.db",
  cronSecret: process.env.CRON_SECRET || "",
};

export const smtpConfigured = () => Boolean(env.smtp.user && env.smtp.pass);
export const imapConfigured = () => Boolean(env.imap.user && env.imap.pass);
