"use server"

import { CONTACT_SUBJECTS } from "@/lib/options"
import { transporter, OWNER_EMAIL, escapeHtml, textToHtml, row } from "@/lib/mail"

export type ContactState = {
  status: "idle" | "success" | "error"
  message?: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function field(formData: FormData, name: string, max: number) {
  return String(formData.get(name) ?? "").trim().slice(0, max)
}

export async function sendContactRequest(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Champ piège invisible : un humain le laisse vide.
  if (field(formData, "website", 200)) return { status: "success" }

  const name = field(formData, "name", 120)
  const email = field(formData, "email", 200)
  const phone = field(formData, "phone", 40)
  const subject = field(formData, "subject", 80)
  const message = field(formData, "message", 3000)

  if (!name || !email || !message || !subject) {
    return { status: "error", message: "Merci de remplir les champs obligatoires." }
  }
  if (!EMAIL_RE.test(email)) {
    return { status: "error", message: "L'adresse email ne semble pas valide." }
  }
  if (!(CONTACT_SUBJECTS as readonly string[]).includes(subject)) {
    return { status: "error", message: "Choisissez un type de demande." }
  }

  try {
    await transporter.sendMail({
      from: `"Site — demande" <${process.env.MAIL_USER}>`,
      to: OWNER_EMAIL,
      replyTo: { name, address: email },
      subject: `${subject} — ${name}`,
      text: `${name} <${email}>${phone ? ` · ${phone}` : ""}\n${subject}\n\n${message}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;padding:24px;">
          <p style="font-size:12px;color:#777;margin:0 0 16px;">Nouvelle demande depuis le site. Réponds simplement à ce mail.</p>
          <table style="border-collapse:collapse;margin-bottom:20px;">
            ${row("Nom", escapeHtml(name))}
            ${row("Email", escapeHtml(email))}
            ${phone ? row("Téléphone", escapeHtml(phone)) : ""}
            ${row("Objet", escapeHtml(subject))}
          </table>
          <div style="border-top:1px solid #e5e5e5;padding-top:16px;font-size:14px;line-height:1.7;color:#111;">
            ${textToHtml(message)}
          </div>
        </div>`,
    })
    return { status: "success" }
  } catch (error) {
    console.error("Envoi de la demande impossible :", error)
    return {
      status: "error",
      message: "Le message n'est pas parti. Réessayez, ou écrivez-moi directement par mail.",
    }
  }
}
