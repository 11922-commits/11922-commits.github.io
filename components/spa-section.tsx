import Image from "next/image"
import { Button } from "@/components/ui/button"

export function SpaSection() {
  return (
    <section id="spa" className="relative py-24 px-6">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/spa.jpg"
          alt="Luxury Spa"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-foreground/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto max-w-4xl text-center">
        <p className="text-sm tracking-[0.2em] uppercase text-background/80 mb-4">
          สปาและเวลเนส
        </p>
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-background mb-6 text-balance">
          ผ่อนคลายกายและใจ
        </h2>
        <p className="text-background/90 leading-relaxed mb-8 max-w-2xl mx-auto">
          Serenity Spa ของเรานำเสนอทรีทเมนต์ระดับโลก
          ผสมผสานเทคนิคแบบดั้งเดิมและสมัยใหม่
          เพื่อการผ่อนคลายอย่างล้ำลึก ท่ามกลางบรรยากาศที่สงบเงียบ
        </p>

        {/* Services */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="text-background">
            <h3 className="font-serif text-xl mb-2">นวดแผนไทย</h3>
            <p className="text-background/70 text-sm">
              นวดบรรเทาอาการปวดเมื่อย ด้วยเทคนิคดั้งเดิม
            </p>
          </div>
          <div className="text-background">
            <h3 className="font-serif text-xl mb-2">อโรมาเทอราพี</h3>
            <p className="text-background/70 text-sm">
              ทรีทเมนต์ด้วยน้ำมันหอมระเหยจากธรรมชาติ
            </p>
          </div>
          <div className="text-background">
            <h3 className="font-serif text-xl mb-2">Facial Treatment</h3>
            <p className="text-background/70 text-sm">
              บำรุงผิวหน้าด้วยผลิตภัณฑ์ระดับพรีเมียม
            </p>
          </div>
        </div>

        <Button
          size="lg"
          className="bg-background text-foreground hover:bg-background/90 px-8"
        >
          จองทรีทเมนต์
        </Button>
      </div>
    </section>
  )
}
