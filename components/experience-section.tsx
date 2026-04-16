import Image from "next/image"
import { Button } from "@/components/ui/button"

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 px-6 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative h-[500px] rounded-lg overflow-hidden">
              <Image
                src="/images/sky-lounge.jpg"
                alt="Sky Lounge"
                fill
                className="object-cover"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-8 -right-8 bg-card p-6 rounded-lg shadow-xl border border-border max-w-xs hidden lg:block">
              <p className="font-serif text-lg text-foreground mb-2">
                {"\""}ประสบการณ์ที่น่าจดจำ{"\""}
              </p>
              <p className="text-muted-foreground text-sm">
                ได้เห็นวิวเครื่องบินขึ้นลงจากห้องพัก เป็นสิ่งที่ไม่เคยลืม
              </p>
              <p className="text-accent text-sm mt-2">— คุณสมชาย, กรุงเทพฯ</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-sm tracking-[0.2em] uppercase text-accent mb-4">
              ประสบการณ์พิเศษ
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6 text-balance">
              ค้นพบความงดงาม
              <br />
              ของวิวสนามบิน
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              สัมผัสประสบการณ์ที่ไม่เหมือนใคร
              กับวิวเครื่องบินขึ้นลงที่สวยงามในยามค่ำคืน
              แสงไฟจากรันเวย์ที่สะท้อนในความมืด
              สร้างบรรยากาศที่โรแมนติกและน่าหลงใหล
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Sky Lounge ของเราเปิดให้บริการตลอด 24 ชั่วโมง
              พร้อมเครื่องดื่มและอาหารว่างระดับพรีเมียม
              ให้คุณนั่งชมวิวได้อย่างเพลิดเพลิน
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8">
                สำรองที่นั่ง Sky Lounge
              </Button>
              <Button
                variant="ghost"
                className="text-accent hover:text-accent/80"
              >
                เรียนรู้เพิ่มเติม →
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
