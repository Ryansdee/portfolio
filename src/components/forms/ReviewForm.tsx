"use client"

import { useActionState, useState } from "react"
import { submitReview, type ReviewState } from "@/app/avis/actions"
import { REVIEW_SERVICES } from "@/lib/options"
import { buttonClass, honeypotClass, inputClass, labelClass } from "./styles"

const initialState: ReviewState = { status: "idle" }

export default function ReviewForm({ defaultService }: { defaultService?: string }) {
  const [state, formAction, pending] = useActionState(submitReview, initialState)
  const [rating, setRating] = useState(5)

  if (state.status === "success") {
    return (
      <div className="rounded-2xl bg-mint p-6 sm:p-8" role="status">
        <p className="font-display text-[28px] font-bold leading-tight text-forest mb-2">Merci beaucoup.</p>
        <p className="text-[15px] leading-relaxed text-stone-700 max-w-[46ch]">
          Votre avis est bien arrivé. Je le relis puis il apparaîtra sur le site.
        </p>
      </div>
    )
  }

  return (
    <form action={formAction} className="flex flex-col gap-6">
      <fieldset>
        <legend className={`${labelClass} mb-2`}>Votre note</legend>
        <div className="flex gap-1" role="radiogroup">
          {[1, 2, 3, 4, 5].map((n) => (
            <label
              key={n}
              className={`cursor-pointer w-12 h-12 flex items-center justify-center border-2 text-[16px] font-semibold tabular-nums transition rounded-full has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-forest/30 ${
                n <= rating
                  ? "bg-sun border-sun text-ink"
                  : "bg-white border-stone-300 text-stone-500 hover:border-forest"
              }`}
            >
              <input
                type="radio"
                name="rating"
                value={n}
                checked={rating === n}
                onChange={() => setRating(n)}
                className="sr-only"
              />
              {n}
            </label>
          ))}
          <span className="self-center ml-3 text-[14px] text-stone-500">sur 5</span>
        </div>
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="r-text" className={labelClass}>Votre avis</label>
        <textarea
          id="r-text"
          name="text"
          required
          minLength={15}
          maxLength={1200}
          rows={6}
          placeholder="Ce que j'ai fait pour vous, comment ça s'est passé, ce que vous en retenez."
          className={`${inputClass} resize-y leading-relaxed`}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="r-name" className={labelClass}>Nom affiché</label>
          <input id="r-name" name="name" required maxLength={80} placeholder="Sophie M." className={inputClass} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="r-context" className={labelClass}>
            Activité ou ville <span className="text-stone-400">(facultatif)</span>
          </label>
          <input id="r-context" name="context" maxLength={80} placeholder="Fleuriste, Namur" className={inputClass} />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="r-service" className={labelClass}>Pour quel service ?</label>
        <select
          id="r-service"
          name="service"
          required
          defaultValue={defaultService ?? REVIEW_SERVICES[0]}
          className={`${inputClass} cursor-pointer`}
        >
          {REVIEW_SERVICES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className={honeypotClass} aria-hidden="true">
        <label htmlFor="r-website">Ne pas remplir</label>
        <input id="r-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {state.status === "error" && (
        <p role="alert" className="text-[14px] text-red-800 bg-red-50 rounded-xl px-4 py-3">
          {state.message}
        </p>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <button type="submit" disabled={pending} className={buttonClass}>
          {pending ? "Envoi…" : "Envoyer mon avis"}
        </button>
        <p className="text-[13px] text-stone-500">
          Votre adresse email n&apos;est pas demandée. Seuls le nom et l&apos;activité sont affichés.
        </p>
      </div>
    </form>
  )
}
