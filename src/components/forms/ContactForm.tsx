"use client"

import { useActionState, useEffect, useRef } from "react"
import { sendContactRequest, type ContactState } from "@/app/actions/contact"
import { CONTACT_SUBJECTS } from "@/lib/options"
import { buttonClass, honeypotClass, inputClass, labelClass } from "./styles"

const initialState: ContactState = { status: "idle" }

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactRequest, initialState)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.status === "success") formRef.current?.reset()
  }, [state])

  if (state.status === "success") {
    return (
      <div className="rounded-2xl bg-mint p-6 sm:p-8" role="status">
        <p className="font-display text-[26px] font-bold leading-tight text-forest mb-2">Message reçu.</p>
        <p className="text-[15px] leading-relaxed text-stone-700 max-w-[46ch]">
          Je vous réponds directement par mail, en général dans la journée. Pensez à jeter
          un œil dans vos indésirables si vous ne voyez rien venir.
        </p>
      </div>
    )
  }

  return (
    <form ref={formRef} action={formAction} className="flex flex-col gap-5" noValidate={false}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="c-name" className={labelClass}>Nom</label>
          <input id="c-name" name="name" required maxLength={120} autoComplete="name" className={inputClass} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="c-email" className={labelClass}>Email</label>
          <input id="c-email" name="email" type="email" required maxLength={200} autoComplete="email" className={inputClass} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="c-subject" className={labelClass}>C&apos;est pour</label>
          <select id="c-subject" name="subject" required defaultValue="" className={`${inputClass} cursor-pointer`}>
            <option value="" disabled>Choisir…</option>
            {CONTACT_SUBJECTS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="c-phone" className={labelClass}>
            Téléphone <span className="text-stone-400">(facultatif)</span>
          </label>
          <input id="c-phone" name="phone" type="tel" maxLength={40} autoComplete="tel" className={inputClass} />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="c-message" className={labelClass}>Votre message</label>
        <textarea
          id="c-message"
          name="message"
          required
          maxLength={3000}
          rows={6}
          placeholder="Ce dont vous avez besoin, ou ce qui ne marche plus. Pour un dépannage : marque de l'appareil et ce qui se passe à l'écran."
          className={`${inputClass} resize-y leading-relaxed`}
        />
      </div>

      <div className={honeypotClass} aria-hidden="true">
        <label htmlFor="c-website">Ne pas remplir</label>
        <input id="c-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {state.status === "error" && (
        <p role="alert" className="text-[14px] text-red-800 bg-red-50 rounded-xl px-4 py-3">
          {state.message}
        </p>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
        <button type="submit" disabled={pending} className={buttonClass}>
          {pending ? "Envoi…" : "Envoyer"}
        </button>
        <p className="text-[13px] text-stone-500">
          Pas de compte, pas d&apos;espace client : la suite se passe par mail.
        </p>
      </div>
    </form>
  )
}
