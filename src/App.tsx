import { ScrollProgress } from "@/components/scroll-progress"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { SiteJsonLd } from "@/components/site-jsonld"
import { AboutSection } from "@/components/sections/about-section"
import { ContactSection } from "@/components/sections/contact-section"
import { FaqSection } from "@/components/sections/faq-section"
import { HeroSection } from "@/components/sections/hero-section"
import { ProcessSection } from "@/components/sections/process-section"
import { ServicesSection } from "@/components/sections/services-section"
import { WorkCarousel } from "@/components/work-carousel"

export default function App() {
  return (
    <div id="top" className="min-h-svh">
      <SiteJsonLd />
      <ScrollProgress />
      <SiteHeader />
      <main className="mx-auto max-w-lg px-5 pb-16">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <WorkCarousel />
        <ProcessSection />
        <FaqSection />
        <ContactSection />
        <SiteFooter />
      </main>
    </div>
  )
}
