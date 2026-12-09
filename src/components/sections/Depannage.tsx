import { Gauge, MonitorSmartphone, Wifi, HardDrive, Wrench, Headset } from "lucide-react"
import { interventions } from "@/data/interventions"

const services = [
  { icon: Gauge, title: "Ordinateur lent ou qui plante", text: "Nettoyage, virus, démarrage interminable, passage à un disque SSD." },
  { icon: MonitorSmartphone, title: "Nouvel ordinateur", text: "Installation, transfert de vos fichiers, logiciels et boîtes mail." },
  { icon: Wifi, title: "Wi-Fi, réseau, imprimante", text: "Pièces sans signal, imprimante introuvable, partage au bureau." },
  { icon: HardDrive, title: "Données et sauvegardes", text: "Récupérer des fichiers, mettre en place une sauvegarde automatique." },
  { icon: Wrench, title: "Matériel", text: "Diagnostic de panne, remplacement de pièces, conseils avant achat." },
  { icon: Headset, title: "Aide à distance", text: "Pour un souci logiciel, je prends la main sur votre écran avec votre accord." },
]

const dateFmt = new Intl.DateTimeFormat("fr-BE", { day: "numeric", month: "short" })

function formatDate(iso: string) {
  const d = new Date(`${iso}T12:00:00`)
  return Number.isNaN(d.getTime()) ? iso : dateFmt.format(d)
}

export default function Depannage() {
  const latest = [...interventions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5)

  return (
    <section id="depannage" className="scroll-mt-16 py-20 sm:py-24 bg-sun-soft">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="font-display text-[16px] font-semibold text-clay mb-3">Dépannage informatique</p>
          <h2 className="font-display text-[36px] sm:text-[48px] leading-[1.05] font-bold tracking-[-0.025em] text-ink mb-5">
            Votre ordinateur fait des siennes ?
          </h2>
          <p className="text-[18px] leading-relaxed text-stone-700">
            Particuliers, indépendants, petites équipes. Je vous explique ce qui s&apos;est passé avec
            des mots simples, et je ne remplace une pièce que si c&apos;est vraiment nécessaire.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-8 items-start">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {services.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl bg-white/80 border border-sun/40 p-5">
                <span className="inline-flex w-10 h-10 items-center justify-center rounded-xl bg-forest text-sun mb-4">
                  <Icon size={20} strokeWidth={2} />
                </span>
                <h3 className="font-display text-[18px] font-bold tracking-tight text-ink mb-1.5">{title}</h3>
                <p className="text-[15px] leading-relaxed text-stone-600">{text}</p>
              </div>
            ))}
          </div>

          {latest.length > 0 && (
            <div className="rounded-3xl bg-white p-6 sm:p-8 border border-stone-200 shadow-[0_24px_48px_-32px_rgba(0,0,0,0.3)] lg:rotate-[0.6deg]">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-display text-[22px] font-bold tracking-tight text-ink">Mon carnet d&apos;interventions</h3>
                <span className="relative flex h-2.5 w-2.5" aria-hidden>
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-forest/50" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-forest" />
                </span>
              </div>
              <p className="text-[14px] text-stone-500 mb-5">Les dernières, sans noms, par respect pour mes clients.</p>

              <ol className="space-y-0">
                {latest.map((item) => (
                  <li key={`${item.date}-${item.titre}`} className="flex gap-4 py-4 border-t border-dashed border-stone-300">
                    <time
                      dateTime={item.date}
                      className="shrink-0 w-16 text-center rounded-lg bg-sun-soft text-[13px] font-semibold text-ink py-1.5 h-fit"
                    >
                      {formatDate(item.date)}
                    </time>
                    <div>
                      <p className="text-[15px] leading-snug text-ink mb-1">{item.titre}</p>
                      <p className="text-[13px] text-stone-500">{item.lieu} · {item.mode}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
