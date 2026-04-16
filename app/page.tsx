import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { RoomsSection } from "@/components/rooms-section"
import { ExperienceSection } from "@/components/experience-section"
import { SpaSection } from "@/components/spa-section"
import { BookingSection } from "@/components/booking-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection />
      <RoomsSection />
      <ExperienceSection />
      <SpaSection />
      <BookingSection />
      <Footer />
    </main>
  )
}
