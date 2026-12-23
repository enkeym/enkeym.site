import Contact from "@/components/contact/Contact"
import Hero from "@/components/hero/Hero"
import Services from "@/components/services/Services"
import { SectionScroll } from "./SectionScroll"

export default function HomePage() {
  return (
    <>
      <SectionScroll />
      <section id="home">
        <Hero />
      </section>
      <main>
        <section id="services">
          <Services />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
    </>
  )
}
