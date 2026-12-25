import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import { randomUUID } from "node:crypto";
import { env, smtpConfigured } from "@/lib/env";

const g = globalThis as unknown as { __smtp?: Transporter };

function transport(): Transporter {
  if (!smtpConfigured()) throw new Error("SMTP is not configured. Set SMTP_USER and SMTP_PASS in .env.local.");
  g.__smtp ??= nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.port === 465,
    auth: { user: env.smtp.user, pass: env.smtp.pass },
    pool: true,
    maxConnections: 1,
  });
  return g.__smtp;
}

export type OutgoingMail = {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
  inReplyTo?: string;
  references?: string[];
  /** Adds a List-Unsubscribe header (recommended for outreach). */
  unsubscribe?: boolean;
  attachments?: { filename: string; content: Buffer; contentType?: string }[];
};

/** Sends a plain-text email and returns its Message-ID. */
export async function sendMail(mail: OutgoingMail): Promise<string> {
  const domain = env.smtp.user.split("@")[1] || "localhost";
  const messageId = `<${randomUUID()}@${domain}>`;
  await transport().sendMail({
    from: { name: env.senderName, address: env.smtp.user },
    to: mail.to,
    subject: mail.subject,
    text: mail.text,
    replyTo: mail.replyTo,
    messageId,
    inReplyTo: mail.inReplyTo,
    references: mail.references,
    attachments: mail.attachments,
    headers: mail.unsubscribe
      ? { "List-Unsubscribe": `<mailto:${env.smtp.user}?subject=unsubscribe>` }
      : undefined,
  });
  return messageId;
}

export async function verifySmtp(): Promise<void> {
  await transport().verify();
}
