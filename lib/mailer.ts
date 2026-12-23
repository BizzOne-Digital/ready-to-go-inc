import "server-only";
import nodemailer from "nodemailer";
import { business } from "@/data/business";

export class MailNotConfiguredError extends Error {}

type Row = [label: string, value: string];

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function getConfig() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, CONTACT_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !SMTP_FROM || !CONTACT_EMAIL) {
    throw new MailNotConfiguredError("SMTP environment variables are incomplete.");
  }
  const port = Number(SMTP_PORT) || 587;
  return { host: SMTP_HOST, port, user: SMTP_USER, pass: SMTP_PASS, from: SMTP_FROM, inbox: CONTACT_EMAIL };
}

function render(heading: string, intro: string, rows: Row[], outro = "") {
  const text = [heading, "", intro, "", ...rows.map(([l, v]) => `${l}: ${v}`), "", outro].join("\n").trim();
  const html = `<!doctype html><html lang="en"><body style="margin:0;background:#F5F0E8;padding:24px;font-family:Arial,sans-serif;color:#191919">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;margin:0 auto;background:#ffffff">
<tr><td style="background:#080808;padding:22px 28px;color:#D4B078;font-family:Georgia,serif;font-size:22px">${escapeHtml(business.name)}</td></tr>
<tr><td style="padding:28px">
<h1 style="margin:0 0 12px;font-family:Georgia,serif;font-size:24px;font-weight:normal">${escapeHtml(heading)}</h1>
<p style="margin:0 0 20px;line-height:1.6">${escapeHtml(intro)}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows
    .map(
      ([l, v]) =>
        `<tr><td style="padding:10px 12px 10px 0;border-top:1px solid #e6dfd3;width:38%;vertical-align:top;color:#5c574f">${escapeHtml(l)}</td><td style="padding:10px 0;border-top:1px solid #e6dfd3;vertical-align:top">${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`,
    )
    .join("")}</table>
${outro ? `<p style="margin:20px 0 0;line-height:1.6">${escapeHtml(outro).replace(/\n/g, "<br>")}</p>` : ""}
</td></tr></table></body></html>`;
  return { text, html };
}

interface Submission {
  customer: { name: string; email: string };
  internal: { subject: string; heading: string; intro: string; rows: Row[] };
  acknowledgment: { subject: string; heading: string; intro: string; rows: Row[] };
}

/** Business email must succeed. A failed acknowledgment is logged but does not fail the request. */
export async function sendSubmission({ customer, internal, acknowledgment }: Submission) {
  const config = getConfig();
  const transport = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    requireTLS: config.port === 587,
    auth: { user: config.user, pass: config.pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  await transport.sendMail({
    from: config.from,
    to: config.inbox,
    replyTo: { name: customer.name, address: customer.email },
    subject: internal.subject,
    ...render(internal.heading, internal.intro, internal.rows),
  });

  try {
    await transport.sendMail({
      from: config.from,
      to: { name: customer.name, address: customer.email },
      replyTo: config.inbox,
      subject: acknowledgment.subject,
      ...render(
        acknowledgment.heading,
        acknowledgment.intro,
        acknowledgment.rows,
        `Need to change something? Call ${business.phoneDisplay} or reply to this email.\n${business.name}`,
      ),
    });
  } catch (error) {
    console.error("[mail] acknowledgment failed:", error instanceof Error ? error.message : "unknown error");
  }
}
