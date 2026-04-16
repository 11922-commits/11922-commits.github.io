import Link from "next/link"
import { Plane, MapPin, Phone, Mail } from "lucide-react"

const footerLinks = {
  hotel: [
    { label: "เกี่ยวกับเรา", href: "#" },
    { label: "ห้องพัก", href: "#rooms" },
    { label: "สิ่งอำนวยความสะดวก", href: "#" },
    { label: "แกลเลอรี่", href: "#" },
  ],
  services: [
    { label: "สปา", href: "#spa" },
    { label: "ห้องอาหาร", href: "#dining" },
    { label: "Sky Lounge", href: "#experience" },
    { label: "รถรับส่งสนามบิน", href: "#" },
  ],
  info: [
    { label: "จองห้องพัก", href: "#contact" },
    { label: "ข้อเสนอพิเศษ", href: "#" },
    { label: "นโยบายความเป็นส่วนตัว", href: "#" },
    { label: "เงื่อนไขการจอง", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Plane className="h-6 w-6" />
              <span className="font-serif text-xl tracking-wide">
                Runway View
              </span>
            </Link>
            <p className="text-primary-foreground/70 leading-relaxed mb-6 max-w-sm">
              โรงแรมหรูติดสนามบิน มอบประสบการณ์การพักผ่อนที่ไม่เหมือนใคร
              พร้อมวิวสนามบินที่น่าหลงใหล
            </p>
            <div className="space-y-2 text-sm text-primary-foreground/70">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                123 ถนนสนามบิน กรุงเทพฯ 10210
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                02-XXX-XXXX
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                info@runwayviewhotel.com
              </p>
            </div>
          </div>

          {/* Hotel Links */}
          <div>
            <h4 className="font-serif text-lg mb-4">โรงแรม</h4>
            <ul className="space-y-2">
              {footerLinks.hotel.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-serif text-lg mb-4">บริการ</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info Links */}
          <div>
            <h4 className="font-serif text-lg mb-4">ข้อมูล</h4>
            <ul className="space-y-2">
              {footerLinks.info.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/60 text-sm">
            © 2026 Runway View Hotel. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="text-primary-foreground/60 hover:text-primary-foreground transition-colors text-sm"
            >
              Facebook
            </Link>
            <Link
              href="#"
              className="text-primary-foreground/60 hover:text-primary-foreground transition-colors text-sm"
            >
              Instagram
            </Link>
            <Link
              href="#"
              className="text-primary-foreground/60 hover:text-primary-foreground transition-colors text-sm"
            >
              LINE
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
