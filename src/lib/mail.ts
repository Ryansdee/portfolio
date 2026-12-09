import nodemailer from "nodemailer"

export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
})

/** Adresse qui reçoit les demandes et les avis. */
export const OWNER_EMAIL = process.env.MAIL_TO ?? process.env.MAIL_USER

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://ryansdee.netlify.app").replace(/\/$/, "")

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

/** Texte libre -> HTML sûr, retours à la ligne conservés. */
export function textToHtml(value: string) {
  return escapeHtml(value).replace(/\r?\n/g, "<br/>")
}

/** Ligne de tableau pour les mails internes. */
export function row(label: string, value: string) {
  return `<tr>
    <td style="padding:8px 16px 8px 0;color:#777;font-size:13px;vertical-align:top;white-space:nowrap;">${label}</td>
    <td style="padding:8px 0;color:#111;font-size:14px;line-height:1.6;">${value}</td>
  </tr>`
}
