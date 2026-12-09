import type { Metadata } from "next"
import Link from "next/link"
import ReviewForm from "@/components/forms/ReviewForm"
import { REVIEW_SERVICES } from "@/lib/options"

export const metadata: Metadata = {
  title: "Laisser un avis — Ryan Deschuyteneer",
  description: "Donnez votre avis sur la mission réalisée.",
  robots: { index: false, follow: false },
}

export default async function AvisPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const { service } = await searchParams
  // Lien raccourci : /avis?service=web ou /avis?service=depannage
  const preset =
    service === "web" ? REVIEW_SERVICES[0] : service === "depannage" ? REVIEW_SERVICES[1] : undefined

  return (
    <main className="min-h-screen bg-paper">
      <div className="max-w-2xl mx-auto px-5 sm:px-6 py-10 sm:py-16">
        <Link href="/" className="inline-flex items-center gap-2 font-display text-[20px] font-bold text-ink">
          <span className="w-3 h-3 rounded-full bg-sun ring-2 ring-forest" aria-hidden />
          Ryan
        </Link>

        <h1 className="font-display text-[40px] sm:text-[54px] leading-[1.02] font-bold tracking-[-0.03em] text-ink mt-12 mb-5">
          Merci pour votre confiance !
        </h1>
        <p className="text-[18px] leading-relaxed text-stone-700 mb-10 max-w-[50ch]">
          Merci d&apos;avoir travaillé avec moi. Quelques lignes honnêtes aident les prochains
          clients à se décider, et m&apos;aident à m&apos;améliorer. Comptez deux minutes.
        </p>

        <div className="rounded-3xl bg-white border border-stone-200 p-6 sm:p-8">
          <ReviewForm defaultService={preset} />
        </div>
      </div>
    </main>
  )
}
