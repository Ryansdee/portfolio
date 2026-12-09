import { Check } from "lucide-react"

const offers = [
  {
    title: "Site vitrine",
    text: "Pour être trouvé sur Google et rassurer vos clients. Rapide, lisible sur téléphone, et vous changez vos textes et photos vous-même.",
    for: "Commerces, indépendants, artisans",
  },
  {
    title: "Application web",
    text: "Prise de rendez-vous, espace client, back-office, paiement en ligne. Du sur-mesure quand un outil tout fait ne suffit plus.",
    for: "PME, associations, projets qui grandissent",
  },
  {
    title: "IA dans vos outils",
    text: "Trier vos mails, répondre aux questions fréquentes à partir de vos documents, résumer des fichiers. Seulement si ça vous fait vraiment gagner du temps.",
    for: "Équipes qui croulent sous l'administratif",
  },
]

const iaDoes = [
  "Le code répétitif et la mise en place",
  "Les premiers jets de textes",
  "Les scripts ponctuels et conversions",
]

const iDo = [
  "Les choix techniques et l'architecture",
  "La sécurité de vos données et formulaires",
  "La relecture complète avant la mise en ligne",
  "La vitesse, l'accessibilité et le référencement",
]

export default function WebDev() {
  return (
    <section id="web" className="scroll-mt-16 py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="font-display text-[16px] font-semibold text-clay mb-3">Sites web</p>
          <h2 className="font-display text-[36px] sm:text-[48px] leading-[1.05] font-bold tracking-[-0.025em] text-ink mb-5">
            Un site qui travaille pour vous, pas l&apos;inverse.
          </h2>
          <p className="text-[18px] leading-relaxed text-stone-700">
            Je m&apos;occupe de tout : conception, développement, mise en ligne. Vous gardez la main
            sur votre contenu, et vous avez quelqu&apos;un à appeler si besoin.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
          {offers.map((o, i) => (
            <article
              key={o.title}
              className={`rounded-3xl p-7 sm:p-8 flex flex-col ${
                i === 0 ? "bg-mint" : i === 1 ? "bg-cream" : "bg-sun-soft"
              }`}
            >
              <h3 className="font-display text-[26px] font-bold tracking-tight text-ink mb-3">{o.title}</h3>
              <p className="text-[16px] leading-relaxed text-stone-700 mb-6 flex-1">{o.text}</p>
              <p className="text-[14px] font-medium text-stone-600 border-t border-ink/10 pt-4">
                Idéal pour : {o.for}
              </p>
            </article>
          ))}
        </div>

        {/* L'IA, honnêtement */}
        <div className="rounded-[32px] bg-forest text-white p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-14">
          <div>
            <h3 className="font-display text-[30px] sm:text-[38px] leading-[1.1] font-bold tracking-[-0.02em] mb-5">
              Et l&apos;IA dans tout ça ?
            </h3>
            <p className="text-[17px] leading-relaxed text-white/80 mb-4">
              Je l&apos;utilise tous les jours. Elle écrit vite, mais elle se trompe avec beaucoup
              d&apos;aplomb. Savoir coder, c&apos;est ce qui permet de repérer ses erreurs.
            </p>
            <p className="text-[17px] leading-relaxed text-white/80">
              Pour vous, ça veut dire moins d&apos;heures facturées, sans vous retrouver avec un site
              que personne ne sait réparer.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white/10 p-6">
              <p className="font-display text-[18px] font-semibold mb-4">L&apos;IA m&apos;aide pour</p>
              <ul className="space-y-3 text-[15px] text-white/85">
                {iaDoes.map((t) => (
                  <li key={t} className="flex gap-2.5"><span className="text-sun">→</span>{t}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-white text-ink p-6">
              <p className="font-display text-[18px] font-semibold mb-4">Je garde pour moi</p>
              <ul className="space-y-3 text-[15px] text-stone-700">
                {iDo.map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <Check size={18} className="text-forest shrink-0 mt-0.5" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
