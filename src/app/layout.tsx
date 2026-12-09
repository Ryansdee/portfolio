import type { Metadata } from "next"
import { Bricolage_Grotesque, Figtree } from "next/font/google"
import "./globals.css"

const body = Figtree({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
})

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display-face",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://ryansdee.netlify.app"),
  title: "Ryan Deschuyteneer — Développement web & dépannage informatique",
  description:
    "Sites et applications web construits avec l'IA mais pensés par un développeur, et dépannage informatique sur place ou à distance en Belgique.",
  keywords: [
    "développeur web",
    "dépannage informatique",
    "belgique",
    "next.js",
    "intégration IA",
    "freelance",
  ],
  openGraph: {
    title: "Ryan Deschuyteneer — Développement web & dépannage informatique",
    description: "Sites et applications web, intégration d'IA et dépannage informatique en Belgique.",
    url: "/",
    siteName: "Ryan Deschuyteneer",
    locale: "fr_BE",
    type: "website",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${body.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  )
}
