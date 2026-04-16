import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Bed, Users, Maximize } from "lucide-react"

const rooms = [
  {
    name: "Runway Deluxe",
    description: "ห้องพักสุดหรูพร้อมวิวรันเวย์ ตกแต่งอย่างประณีต",
    image: "/images/suite-room.jpg",
    price: "4,500",
    size: "45",
    beds: "1 เตียงคิงไซส์",
    guests: "2",
  },
  {
    name: "Sky Lounge Suite",
    description: "ห้องสวีทขนาดใหญ่พร้อมพื้นที่นั่งเล่นส่วนตัว",
    image: "/images/sky-lounge.jpg",
    price: "8,500",
    size: "75",
    beds: "1 เตียงคิงไซส์",
    guests: "3",
  },
  {
    name: "Panorama Grand Suite",
    description: "ห้องที่ดีที่สุดของเรา พร้อมวิวพาโนรามา 180 องศา",
    image: "/images/hero-hotel.jpg",
    price: "15,000",
    size: "120",
    beds: "2 เตียงคิงไซส์",
    guests: "4",
  },
]

export function RoomsSection() {
  return (
    <section id="rooms" className="py-24 px-6 bg-secondary">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.2em] uppercase text-accent mb-4">
            ห้องพัก
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            เลือกห้องพักที่ใช่สำหรับคุณ
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            ทุกห้องพักได้รับการออกแบบอย่างพิถีพิถัน
            เพื่อมอบความสะดวกสบายและประสบการณ์ที่ไม่เหมือนใคร
          </p>
        </div>

        {/* Rooms Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <div
              key={index}
              className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-xl transition-all duration-500"
            >
              {/* Room Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Room Details */}
              <div className="p-6">
                <h3 className="font-serif text-xl text-foreground mb-2">
                  {room.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {room.description}
                </p>

                {/* Room Features */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center gap-1">
                    <Maximize className="h-4 w-4" />
                    <span>{room.size} ตร.ม.</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Bed className="h-4 w-4" />
                    <span>{room.beds}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{room.guests}</span>
                  </div>
                </div>

                {/* Price and CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-serif text-2xl text-foreground">
                      ฿{room.price}
                    </span>
                    <span className="text-muted-foreground text-sm"> / คืน</span>
                  </div>
                  <Button
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    จองเลย
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
