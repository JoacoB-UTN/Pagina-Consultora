import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { LogoCloud } from "@/components/logo-cloud"
import { Services } from "@/components/services"
import { Process } from "@/components/process"
import { CaseStudies } from "@/components/case-studies"
import { TechStack } from "@/components/tech-stack"
import { Testimonials } from "@/components/testimonials"
import { Team } from "@/components/team"
import { CTA } from "@/components/cta"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <LogoCloud />
        <Services />
        <Process />
        <CaseStudies />
        <TechStack />
        <Testimonials />
        <Team />
        <CTA />
      </main>
      <SiteFooter />
    </div>
  )
}
