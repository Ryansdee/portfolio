import Link from "next/link"
import { Star } from "lucide-react"
import type { Review } from "@/lib/reviews"

function Stars({ value }: { value: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${value} sur 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={17} className={n <= value ? "fill-sun text-sun" : "fill-stone-200 text-stone-200"} />
      ))}
    </span>
  )
}

export default function Reviews({ reviews }: { reviews: Review[] }) {
  const average = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : null

  return (
    <section id="avis" className="scroll-mt-16 py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <p className="font-display text-[16px] font-semibold text-clay mb-3">Avis clients</p>
            <h2 className="font-display text-[36px] sm:text-[48px] leading-[1.05] font-bold tracking-[-0.025em] text-ink">
              Ils m&apos;ont fait confiance
            </h2>
          </div>
          {average !== null && (
            <p className="flex items-center gap-2 text-[16px] text-stone-700">
              <Star size={20} className="fill-sun text-sun" />
              <strong className="text-ink">{average.toLocaleString("fr-BE", { maximumFractionDigits: 1 })}/5</strong>
              sur {reviews.length} avis
            </p>
          )}
        </div>

        {reviews.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-stone-300 p-8 sm:p-12 text-center">
            <p className="font-display text-[24px] font-bold text-ink mb-2">Les premiers avis arrivent.</p>
            <p className="text-[16px] text-stone-600 max-w-[48ch] mx-auto mb-6">
              Chaque avis publié ici vient d&apos;un vrai client, que j&apos;ai invité après sa mission.
            </p>
            <Link href="/avis" className="text-[15px] font-semibold text-forest underline underline-offset-4">
              Vous êtes client ? Laissez votre avis
            </Link>
          </div>
        ) : (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-5">
            {reviews.map((r, i) => (
              <figure
                key={r.id}
                className={`break-inside-avoid mb-5 rounded-3xl p-7 ${
                  i % 3 === 0 ? "bg-mint" : i % 3 === 1 ? "bg-cream" : "bg-sun-soft"
                }`}
              >
                <Stars value={Math.min(5, Math.max(1, Math.round(r.rating)))} />
                <blockquote className="text-[17px] leading-relaxed text-ink mt-4 mb-6 whitespace-pre-line">
                  « {r.text} »
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-forest text-sun font-display font-bold flex items-center justify-center">
                    {r.name.trim().charAt(0).toUpperCase()}
                  </span>
                  <span className="text-[14px] leading-tight">
                    <span className="block font-semibold text-ink">{r.name}</span>
                    <span className="text-stone-600">{[r.context, r.service].filter(Boolean).join(" · ")}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
