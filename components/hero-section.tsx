import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/hero-hotel.jpg"
        alt="Luxury hotel room with airport runway view"
        fill
        className="object-cover"
        priority
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-foreground/40" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <p className="text-sm md:text-base tracking-[0.3em] uppercase text-background/80 mb-4">
          ยินดีต้อนรับสู่
        </p>
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-background tracking-wide mb-6 text-balance">
          Runway View Hotel
        </h1>
        <p className="text-lg md:text-xl text-background/90 max-w-2xl mb-10 leading-relaxed">
          สัมผัสประสบการณ์การพักผ่อนระดับหรู พร้อมวิวสนามบินที่น่าหลงใหล
          <br className="hidden md:block" />
          ในบรรยากาศที่สงบและผ่อนคลาย
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            size="lg"
            className="bg-background text-foreground hover:bg-background/90 px-8 py-6 text-base tracking-wide"
          >
            สำรองห้องพัก
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-background text-background hover:bg-background/10 px-8 py-6 text-base tracking-wide"
          >
            ดูห้องพักทั้งหมด
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown className="h-8 w-8 text-background/70" />
      </div>
    </section>
  )
}
