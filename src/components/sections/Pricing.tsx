import Link from "next/link"
import { Check } from "lucide-react"
import SectionHeading from "@/components/ui/SectionHeading"

const plans = [
  {
    name: "Lancement",
    text: "Une page ou trois pour démarrer ou tester une idée.",
    scope: ["1 à 3 pages", "Adapté au téléphone", "Formulaire de contact", "Référencement de base", "Mise en ligne incluse"],
  },
  {
    name: "Site complet",
    text: "Le site complet d'une entreprise qui veut se démarquer.",
    scope: ["Jusqu'à 8 pages", "Contenu modifiable par vous", "Animations soignées", "Référencement avancé", "Formulaires sur mesure"],
    highlight: true,
  },
  {
    name: "Boutique en ligne",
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
        <SectionHeading
          eyebrow="Formules"
          title="Un point de départ, puis un devis pour vous."
          className="max-w-2xl mb-12"
        >
          Chaque projet est différent. Ces formules donnent une idée de ce qui est compris ;
          le prix final dépend de vos besoins, et vous le connaissez avant de vous engager.
        </SectionHeading>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {plans.map((p) => (
            <article
              key={p.name}
              className={`rounded-3xl p-7 flex flex-col border ${
                p.highlight ? "bg-forest text-white border-forest" : "bg-white border-stone-200"
              }`}
            >
              <h3 className="font-display text-[24px] font-bold tracking-tight mb-2">{p.name}</h3>
              <p className={`text-[15px] leading-relaxed mb-6 ${p.highlight ? "text-white/80" : "text-stone-600"}`}>{p.text}</p>
              <ul className={`space-y-2.5 text-[15px] mb-8 flex-1 ${p.highlight ? "text-white/90" : "text-stone-700"}`}>
                {p.scope.map((s) => (
                  <li key={s} className="flex gap-2.5">
                    <Check size={18} className={`shrink-0 mt-0.5 ${p.highlight ? "text-sun" : "text-forest"}`} />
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
