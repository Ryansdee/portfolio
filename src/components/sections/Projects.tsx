import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

type Project = {
  title: string
  client: string
  year: string
  description: string
  /** Laisser vide si la capture n'existe pas encore dans /public/projects */
  image?: string
  url: string
}

const projects: Project[] = [
  {
    title: "Palki",
    client: "Institut de beauté, Ixelles",
    year: "2026",
    description: "Prise de rendez-vous par soin. La gérante gère seule ses disponibilités, ses tarifs et ses promotions.",
    // Ajoute /public/projects/palki.png puis décommente :
    image: "/projects/palki.png",
    url: "https://palki-beauty.netlify.app/",
  },
  {
    title: "Woppy",
    client: "Plateforme de jobs étudiants",
    year: "2025",
    description: "Met en relation étudiants et recruteurs : offres sur une carte, paiements en ligne, notifications.",
    image: "/projects/woppy.png",
    url: "https://woppy.netlify.app/",
  },
  {
    title: "Vadim Thevelin",
    client: "Photographe, Bruxelles",
    year: "2025",
    description: "Portfolio photo avec un espace privé pour livrer les galeries aux clients.",
    image: "/projects/vadim.png",
    url: "https://vadimthevelin.com/",
  },
  {
    title: "Vits Architecture",
    client: "Cabinet d'architecture",
    year: "2025",
    description: "Site vitrine sobre qui laisse toute la place aux projets du cabinet.",
    image: "/projects/vits.png",
    url: "https://vits-architecture.netlify.app/",
  },
]

export default function Projects() {
  return (
    <section id="projets" className="scroll-mt-16 py-20 sm:py-24 bg-cream">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <p className="font-display text-[16px] font-semibold text-clay mb-3">Réalisations</p>
            <h2 className="font-display text-[36px] sm:text-[48px] leading-[1.05] font-bold tracking-[-0.025em] text-ink">
              Quelques sites en ligne
            </h2>
          </div>
          <p className="text-[16px] text-stone-600 max-w-[34ch]">Cliquez pour les visiter, ils tournent tous en ce moment.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <a
              key={p.title}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-3xl bg-white p-3 border border-stone-200 hover:border-stone-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(0,0,0,0.35)] transition"
            >
              <div className="relative aspect-[16/10] rounded-[18px] overflow-hidden bg-forest">
                {p.image ? (
                  <Image
                    src={p.image}
                    alt={`Capture du site ${p.title}`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top group-hover:scale-[1.02] transition duration-500"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-[56px] font-bold text-sun tracking-tight">{p.title}</span>
                  </div>
                )}
              </div>
              <div className="px-3 pt-5 pb-3">
                <div className="flex items-start justify-between gap-4 mb-1">
                  <h3 className="font-display text-[24px] font-bold tracking-tight text-ink">{p.title}</h3>
                  <ArrowUpRight size={22} className="text-stone-400 group-hover:text-forest transition shrink-0 mt-1" />
                </div>
                <p className="text-[14px] text-stone-500 mb-3">{p.client} · {p.year}</p>
                <p className="text-[16px] leading-relaxed text-stone-700">{p.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
