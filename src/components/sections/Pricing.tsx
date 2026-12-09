import Link from "next/link"

const plans = [
  {
    name: "Starter",
    text: "Une landing page pour démarrer ou tester une idée.",
    scope: ["1 à 3 pages", "Adapté au téléphone", "Formulaire de contact", "Référencement de base", "Mise en ligne incluse"],
  },
  {
    name: "Business",
    text: "Le site complet d'une entreprise qui veut se démarquer.",
    scope: ["Jusqu'à 8 pages", "Contenu modifiable par vous", "Animations soignées", "Référencement avancé", "Formulaires sur mesure"],
    highlight: true,
  },
  {
    name: "E-commerce",
    text: "Vendre en ligne ou proposer un service payant.",
    scope: ["Paiement Stripe", "Comptes clients", "Tableau de bord", "Emails automatiques"],
  },
  {
    name: "Sur mesure",
    text: "Application complexe, mobile, rôles et permissions.",
    scope: ["Web et mobile", "Rôles et accès", "Connexion à vos outils", "3 mois de suivi"],
  },
]

export default function Pricing() {
  return (
    <section id="tarifs" className="scroll-mt-16 py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="font-display text-[16px] font-semibold text-clay mb-3">Formules</p>
          <h2 className="font-display text-[36px] sm:text-[48px] leading-[1.05] font-bold tracking-[-0.025em] text-ink mb-5">
            Un point de départ, puis un devis pour vous.
          </h2>
          <p className="text-[18px] leading-relaxed text-stone-700">
            Chaque projet est différent. Ces formules donnent une idée de ce qui est compris ;
            le prix final dépend de vos besoins, et vous le connaissez avant de vous engager.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {plans.map((p) => (
            <article
              key={p.name}
              className={`rounded-3xl p-7 flex flex-col border ${
                p.highlight ? "bg-forest text-white border-forest" : "bg-white border-stone-200"
              }`}
            >
              {p.highlight && (
                <span className="self-start text-[12px] font-semibold bg-sun text-ink px-2.5 py-1 rounded-full mb-3 -mt-1">
                  Le plus demandé
                </span>
              )}
              <h3 className="font-display text-[24px] font-bold tracking-tight mb-2">{p.name}</h3>
              <p className={`text-[15px] leading-relaxed mb-6 ${p.highlight ? "text-white/80" : "text-stone-600"}`}>{p.text}</p>
              <ul className={`space-y-2.5 text-[15px] mb-8 flex-1 ${p.highlight ? "text-white/90" : "text-stone-700"}`}>
                {p.scope.map((s) => (
                  <li key={s} className="flex gap-2.5">
                    <span className={p.highlight ? "text-sun" : "text-forest"}>✓</span>
                    {s}
                  </li>
                ))}
              </ul>
              <Link
                href="#contact"
                className={`text-center text-[15px] font-semibold px-5 py-3 rounded-full transition ${
                  p.highlight ? "bg-sun text-ink hover:bg-white" : "bg-cream text-ink hover:bg-mint"
                }`}
              >
                Demander un devis
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
