"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

const links = [
  { label: "Sites web", href: "/#web" },
  { label: "Réalisations", href: "/#projets" },
  { label: "Tarifs", href: "/#tarifs" },
  { label: "Dépannage", href: "/#depannage" },
  { label: "Avis", href: "/#avis" },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-50 bg-paper/90 backdrop-blur border-b border-stone-200/70">
      <nav className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-display text-[20px] font-bold tracking-tight text-ink">
          <span className="w-3 h-3 rounded-full bg-sun ring-2 ring-forest" aria-hidden />
          Ryan
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-[15px] text-stone-700 px-3.5 py-2 rounded-full hover:bg-cream hover:text-ink transition"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/#contact"
            className="hidden sm:inline-flex text-[15px] font-semibold bg-forest text-white px-5 py-2.5 rounded-full hover:bg-forest-deep transition"
          >
            Me contacter
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-full hover:bg-cream"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="md:hidden border-t border-stone-200 bg-paper">
          <div className="max-w-6xl mx-auto px-5 py-3 flex flex-col">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-[17px] py-3 border-b border-stone-200 last:border-0 text-ink"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="mt-3 mb-2 text-center text-[16px] font-semibold bg-forest text-white px-5 py-3 rounded-full"
            >
              Me contacter
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
