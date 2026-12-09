import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import Hero from "@/components/sections/Hero"
import WebDev from "@/components/sections/WebDev"
import Projects from "@/components/sections/Projects"
import Pricing from "@/components/sections/Pricing"
import Depannage from "@/components/sections/Depannage"
import Reviews from "@/components/sections/Reviews"
import Contact from "@/components/sections/Contact"
import { getPublishedReviews } from "@/lib/reviews"

// Page statique régénérée au plus toutes les heures ; publier un avis la régénère tout de suite.
export const revalidate = 3600

export default async function Home() {
  const reviews = await getPublishedReviews()

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WebDev />
        <Projects />
        <Pricing />
        <Depannage />
        <Reviews reviews={reviews} />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
