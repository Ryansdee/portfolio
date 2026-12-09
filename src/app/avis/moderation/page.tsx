import type { Metadata } from "next"
import Link from "next/link"
import { loadReviewForModeration } from "@/lib/moderation"
import { moderateReview } from "./actions"

export const metadata: Metadata = {
  title: "Modération d'un avis",
  robots: { index: false, follow: false },
}

export const dynamic = "force-dynamic"

const STATUS_LABEL: Record<string, string> = {
  pending: "En attente",
  published: "Publié sur le site",
  rejected: "Refusé, non affiché",
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-paper">
      <div className="max-w-2xl mx-auto px-6 py-14 sm:py-20">
        <Link href="/" className="font-display text-[20px] font-bold text-ink">
          Ryan Deschuyteneer
        </Link>
        <div className="mt-12">{children}</div>
      </div>
    </main>
  )
}

export default async function ModerationPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams
  const id = typeof params.id === "string" ? params.id : ""
  const token = typeof params.token === "string" ? params.token : ""

  const found = await loadReviewForModeration(id, token).catch(() => null)

  if (!found) {
    return (
      <Shell>
        <h1 className="font-display text-[36px] font-bold text-ink mb-4">Lien invalide</h1>
        <p className="text-[15px] text-stone-700">Ce lien de modération n&apos;est pas valable ou a expiré.</p>
      </Shell>
    )
  }

  const { data } = found
  const status = String(data.status ?? "pending")
  const publish = moderateReview.bind(null, id, token, "published")
  const reject = moderateReview.bind(null, id, token, "rejected")

  return (
    <Shell>
      <p className="text-[13px] uppercase tracking-[0.08em] text-stone-500 mb-3">
        Statut : <span className="text-ink">{STATUS_LABEL[status] ?? status}</span>
      </p>
      <h1 className="font-display text-[36px] font-bold leading-tight text-ink mb-8">
        Avis de {String(data.name)}
      </h1>

      <div className="rounded-3xl bg-white border border-stone-200 p-6 sm:p-8 mb-8">
        <p className="text-[14px] text-stone-500 mb-4">
          {Number(data.rating)}/5 · {String(data.service)}
          {data.context ? ` · ${String(data.context)}` : ""}
        </p>
        <p className="text-[18px] leading-relaxed text-ink whitespace-pre-line">
          {String(data.text)}
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        {status !== "published" && (
          <form action={publish}>
            <button className="text-[15px] font-medium font-semibold bg-forest text-white px-6 py-3 rounded-full hover:bg-forest-deep">
              Publier sur le site
            </button>
          </form>
        )}
        {status !== "rejected" && (
          <form action={reject}>
            <button className="text-[15px] text-ink font-semibold border-2 border-stone-300 px-6 py-3 rounded-full hover:border-ink">
              {status === "published" ? "Retirer du site" : "Refuser"}
            </button>
          </form>
        )}
      </div>
    </Shell>
  )
}
