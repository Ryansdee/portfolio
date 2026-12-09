import { Mail, Clock, MapPin } from "lucide-react"
import ContactForm from "@/components/forms/ContactForm"

const facts = [
  { icon: Clock, text: "Je réponds dans la journée, par mail" },
  { icon: Mail, text: "Devis gratuit et sans engagement" },
  { icon: MapPin, text: "Belgique, sur place ou à distance" },
]

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 pb-20 sm:pb-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="rounded-[32px] bg-forest p-6 sm:p-12 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-12">
          <div className="text-white lg:pt-4">
            <h2 className="font-display text-[36px] sm:text-[48px] leading-[1.05] font-bold tracking-[-0.025em] mb-5">
              Parlez-moi de votre projet ou de votre panne.
            </h2>
            <p className="text-[18px] leading-relaxed text-white/80 mb-8 max-w-[40ch]">
              Quelques lignes suffisent. Pas de compte à créer : je vous réponds personnellement,
              directement dans votre boîte mail.
            </p>
            <ul className="space-y-3">
              {facts.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-[16px] text-white/90">
                  <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                    <Icon size={17} className="text-sun" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-paper p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
