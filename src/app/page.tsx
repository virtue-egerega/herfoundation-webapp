import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { StatisticsSection } from "@/components/statistics-section"
import { WhoWeAreSection } from "@/components/who-we-are-section"
import { HealthEducationSection } from "@/components/health-education-section"
import { DoctorsSection } from "@/components/doctors-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />
      <main>
        <HeroSection />
        <WhoWeAreSection />
        <HealthEducationSection />
        <DoctorsSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
