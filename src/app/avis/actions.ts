"use server"

import { FieldValue } from "firebase-admin/firestore"
import { getAdminDb } from "@/lib/firebase-admin"
import { REVIEWS_COLLECTION } from "@/lib/reviews"
import { REVIEW_SERVICES } from "@/lib/options"
import { generateToken } from "@/lib/token"
import { transporter, OWNER_EMAIL, SITE_URL, escapeHtml, textToHtml, row } from "@/lib/mail"

export type ReviewState = {
  status: "idle" | "success" | "error"
  message?: string
}

function field(formData: FormData, name: string, max: number) {
  return String(formData.get(name) ?? "").trim().slice(0, max)
}

export async function submitReview(_prev: ReviewState, formData: FormData): Promise<ReviewState> {
  if (field(formData, "website", 200)) return { status: "success" }

  const name = field(formData, "name", 80)
  const context = field(formData, "context", 80)
  const service = field(formData, "service", 60)
  const text = field(formData, "text", 1200)
  const rating = Number(formData.get("rating"))

  if (!name || !text) {
    return { status: "error", message: "Il manque votre nom ou votre avis." }
  }
  if (text.length < 15) {
    return { status: "error", message: "Votre avis est un peu court, quelques mots de plus ?" }
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return { status: "error", message: "Choisissez une note entre 1 et 5." }
  }
  if (!(REVIEW_SERVICES as readonly string[]).includes(service)) {
    return { status: "error", message: "Choisissez le type de service." }
  }

  try {
    const modToken = generateToken()
    const ref = await getAdminDb().collection(REVIEWS_COLLECTION).add({
      name,
      context,
      service,
      rating,
      text,
      status: "pending",
      modToken,
      createdAt: FieldValue.serverTimestamp(),
    })

    const modUrl = `${SITE_URL}/avis/moderation?id=${ref.id}&token=${modToken}`

    await transporter.sendMail({
      from: `"Site — avis" <${process.env.MAIL_USER}>`,
      to: OWNER_EMAIL,
      subject: `Nouvel avis ${rating}/5 — ${name}`,
      text: `${name}${context ? ` (${context})` : ""} — ${rating}/5\n\n${text}\n\nPublier ou refuser : ${modUrl}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;padding:24px;">
          <p style="font-size:12px;color:#777;margin:0 0 16px;">Un client a laissé un avis. Il n'est pas encore en ligne.</p>
          <table style="border-collapse:collapse;margin-bottom:20px;">
            ${row("Nom", escapeHtml(name))}
            ${context ? row("Contexte", escapeHtml(context)) : ""}
            ${row("Service", escapeHtml(service))}
            ${row("Note", `${rating}/5`)}
          </table>
          <div style="border-top:1px solid #e5e5e5;padding-top:16px;margin-bottom:24px;font-size:14px;line-height:1.7;color:#111;">
            ${textToHtml(text)}
          </div>
          <a href="${modUrl}" style="display:inline-block;background:#111;color:#fff;text-decoration:none;font-size:14px;padding:10px 18px;border-radius:4px;">
            Publier ou refuser
          </a>
        </div>`,
    })

    return { status: "success" }
  } catch (error) {
    console.error("Enregistrement de l'avis impossible :", error)
    return { status: "error", message: "L'avis n'a pas pu être envoyé. Réessayez dans un instant." }
  }
}
