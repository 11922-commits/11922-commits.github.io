import { Plane, Mountain, Sparkles } from "lucide-react"

const features = [
  {
    icon: Plane,
    title: "วิวสนามบินพาโนรามา",
    description:
      "ชมวิวเครื่องบินขึ้นลงจากห้องพักของคุณ ประสบการณ์ที่ไม่เหมือนใคร",
  },
  {
    icon: Mountain,
    title: "ความสงบท่ามกลางเมือง",
    description:
      "ออกแบบให้ห้องพักเงียบสงบ แม้อยู่ใกล้สนามบินแต่ไม่มีเสียงรบกวน",
  },
  {
    icon: Sparkles,
    title: "บริการระดับพรีเมียม",
    description:
      "บริการ 24 ชั่วโมง ด้วยทีมงานมืออาชีพ พร้อมดูแลทุกความต้องการ",
  },
]

export function AboutSection() {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.2em] uppercase text-accent mb-4">
            เกี่ยวกับเรา
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6 text-balance">
            ที่พักที่สมบูรณ์แบบ
            <br />
            สำหรับนักเดินทาง
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Runway View Hotel
            มอบประสบการณ์การพักผ่อนที่หรูหราและไม่เหมือนใคร
            ด้วยทำเลที่ตั้งติดสนามบิน พร้อมการออกแบบที่เน้นความสงบและความเป็นส่วนตัว
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 bg-card border border-border rounded-lg hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <feature.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-serif text-xl text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
