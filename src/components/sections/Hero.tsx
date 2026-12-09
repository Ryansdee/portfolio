import Link from "next/link"
import Image from "next/image"
import { MapPin, Mail, Receipt } from "lucide-react"
import { interventions } from "@/data/interventions"

/**
 * Quand tu as une photo de toi : place-la dans /public (ex. /public/ryan.jpg)
 * et mets ici "/ryan.jpg". Elle remplacera la capture d'écran.
 */
const PHOTO: string | null = null

const dateFmt = new Intl.DateTimeFormat("fr-BE", { day: "numeric", month: "long" })

export default function Hero() {
  const last = [...interventions].sort((a, b) => b.date.localeCompare(a.date))[0]

  return (
    <section className="relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 pt-12 pb-16 sm:pt-20 sm:pb-24 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-14 lg:gap-10 items-center">
        <div>
          <p className="inline-block font-display text-[17px] font-semibold text-forest bg-mint px-3.5 py-1.5 rounded-full mb-6">
            Bonjour, moi c&apos;est Ryan
          </p>

          <h1 className="font-display text-[42px] sm:text-[58px] leading-[1.02] font-bold tracking-[-0.03em] text-ink mb-6">
            <span className="sm:whitespace-nowrap">Je crée vos sites web</span>
            <br className="hidden sm:block" />{" "}
            et je{" "}
            <span className="relative whitespace-nowrap">
              <span className="absolute inset-x-0 bottom-1 sm:bottom-2 h-4 sm:h-5 bg-sun -rotate-1 rounded" aria-hidden />
              <span className="relative">répare vos PC.</span>
            </span>
          </h1>

          <p className="text-[18px] sm:text-[19px] leading-relaxed text-stone-700 max-w-[46ch] mb-8">
            Un seul interlocuteur pour votre présence en ligne et vos soucis informatiques.
            Vous m&apos;expliquez le problème, je vous réponds par mail avec un prix clair.
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-10">
            <Link
              href="#contact"
              className="text-[16px] font-semibold bg-forest text-white px-7 py-3.5 rounded-full hover:bg-forest-deep transition"
            >
              Expliquer mon besoin
            </Link>
            <Link
              href="#projets"
              className="text-[16px] font-semibold text-ink px-6 py-3.5 rounded-full border-2 border-ink/15 hover:border-ink transition"
            >
              Voir mes réalisations
            </Link>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-stone-600">
            <li className="flex items-center gap-2"><MapPin size={17} className="text-forest" />Belgique, sur place ou à distance</li>
            <li className="flex items-center gap-2"><Mail size={17} className="text-forest" />Réponse dans la journée</li>
            <li className="flex items-center gap-2"><Receipt size={17} className="text-forest" />Devis gratuit</li>
          </ul>
        </div>

        {/* Visuel */}
        <div className="relative mx-auto w-full max-w-[480px] lg:max-w-none pb-10">
          <div className="relative rotate-[1.5deg] rounded-[28px] bg-forest p-3 sm:p-4 shadow-[0_30px_60px_-30px_rgba(31,74,56,0.6)]">
            {PHOTO ? (
              <div className="relative aspect-[4/5] rounded-[20px] overflow-hidden">
                <Image src={PHOTO} alt="Ryan Deschuyteneer" fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" priority />
              </div>
            ) : (
              <div className="rounded-[20px] overflow-hidden bg-white">
                <div className="flex items-center gap-1.5 px-4 py-2.5 bg-stone-100 border-b border-stone-200">
                  <span className="w-2.5 h-2.5 rounded-full bg-clay/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-sun" />
                  <span className="w-2.5 h-2.5 rounded-full bg-forest/50" />
                  <span className="ml-3 text-[12px] text-stone-500 truncate">woppy.netlify.app</span>
                </div>
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/projects/woppy.png"
                    alt="Capture du site Woppy, réalisé par Ryan"
                    fill
                    sizes="(min-width: 1024px) 40vw, 90vw"
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </div>
            )}
          </div>

          {last && (
            <div className="absolute -bottom-2 -left-3 sm:-left-8 w-[250px] sm:w-[270px] -rotate-[4deg] bg-sun-soft border border-sun rounded-2xl p-4 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.35)]">
              <p className="text-[12px] font-semibold uppercase tracking-wide text-clay mb-1.5">
                Dernier dépannage · {dateFmt.format(new Date(`${last.date}T12:00:00`))}
              </p>
              <p className="text-[15px] leading-snug text-ink">{last.titre}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
