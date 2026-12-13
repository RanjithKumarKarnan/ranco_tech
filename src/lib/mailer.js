import nodemailer from 'nodemailer';

const REQUIRED = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'MAIL_TO'];

let transporter;

const getTransporter = () => {
  const missing = REQUIRED.filter((key) => !process.env[key]);
  if (missing.length) throw new Error(`Missing mail settings: ${missing.join(', ')}`);

  const port = Number(process.env.SMTP_PORT);
  transporter ??= nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
  return transporter;
};

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const sendEnquiry = async ({ name, email, mobile, service, budget, message }) => {
  const mail = getTransporter();
  const rows = [
    ['Name', name],
    ['Email', email],
    ['Phone / WhatsApp', mobile],
    ['Service', service],
    ['Budget', budget || 'Not given'],
    ['Project details', message || 'Not given'],
  ];

  await mail.sendMail({
    from: { name: 'RanCoTech Website', address: process.env.SMTP_USER },
    to: process.env.MAIL_TO,
    replyTo: { name, address: email },
    subject: `New Lead from RanCoTech Website — ${service}`,
    text: rows.map(([label, value]) => `${label}: ${value}`).join('\n'),
    html: `<table cellpadding="8" style="border-collapse:collapse;font-family:sans-serif">${rows
      .map(
        ([label, value]) =>
          `<tr><th align="left" valign="top" style="border:1px solid #ddd">${label}</th><td style="border:1px solid #ddd;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
      )
      .join('')}</table>`,
  });
};
