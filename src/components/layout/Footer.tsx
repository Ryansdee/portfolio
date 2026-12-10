import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-forest-deep text-white/70">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-12 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <div>
          <p className="flex items-center gap-2 font-display text-[22px] font-bold text-white mb-2">
            <span className="w-3 h-3 rounded-full bg-sun" aria-hidden />
            Ryan Deschuyteneer
          </p>
          <p className="text-[15px] max-w-[36ch]">
            Sites web et dépannage informatique, en Belgique. Indépendant depuis 2022.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          <Link href="/#web" className="hover:text-white">Sites web</Link>
          <Link href="/#tarifs" className="hover:text-white">Tarifs</Link>
          <Link href="/#depannage" className="hover:text-white">Dépannage</Link>
          <Link href="/#contact" className="hover:text-white">Contact</Link>
          <a href="https://github.com/ryansdee" target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a>
          <a href="https://www.linkedin.com/in/ryan-deschuyteneer-2b1395201/" target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="max-w-6xl mx-auto px-5 sm:px-6 py-5 text-[13px] text-white/50">
          © 2022 – {new Date().getFullYear()} Ryan Deschuyteneer · Belgique
        </p>
      </div>
    </footer>
  )
}
