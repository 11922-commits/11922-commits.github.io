"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Calendar, Users } from "lucide-react"

export function BookingSection() {
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")

  return (
    <section id="contact" className="py-24 px-6 bg-secondary">
      <div className="container mx-auto max-w-4xl">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-sm tracking-[0.2em] uppercase text-accent mb-4">
            จองห้องพัก
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            เริ่มต้นประสบการณ์ของคุณ
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            กรอกข้อมูลเพื่อตรวจสอบห้องว่างและราคาพิเศษ
          </p>
        </div>

        {/* Booking Form */}
        <div className="bg-card border border-border rounded-lg p-8 shadow-lg">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Check-in Date */}
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                เช็คอิน
              </label>
              <Input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="bg-input border-border"
              />
            </div>

            {/* Check-out Date */}
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                เช็คเอาท์
              </label>
              <Input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="bg-input border-border"
              />
            </div>

            {/* Guests */}
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground flex items-center gap-2">
                <Users className="h-4 w-4" />
                จำนวนผู้เข้าพัก
              </label>
              <Select defaultValue="2">
                <SelectTrigger className="bg-input border-border">
                  <SelectValue placeholder="เลือกจำนวน" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 ท่าน</SelectItem>
                  <SelectItem value="2">2 ท่าน</SelectItem>
                  <SelectItem value="3">3 ท่าน</SelectItem>
                  <SelectItem value="4">4 ท่าน</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Room Type */}
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">
                ประเภทห้องพัก
              </label>
              <Select defaultValue="deluxe">
                <SelectTrigger className="bg-input border-border">
                  <SelectValue placeholder="เลือกห้อง" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="deluxe">Runway Deluxe</SelectItem>
                  <SelectItem value="suite">Sky Lounge Suite</SelectItem>
                  <SelectItem value="grand">Panorama Grand Suite</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm">
              * ราคาอาจแตกต่างกันตามช่วงเวลา
            </p>
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-12 w-full sm:w-auto"
            >
              ตรวจสอบห้องว่าง
            </Button>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-2">
            ต้องการความช่วยเหลือในการจอง?
          </p>
          <p className="text-foreground font-serif text-xl">
            โทร: 02-XXX-XXXX
          </p>
          <p className="text-muted-foreground text-sm mt-1">
            เปิดให้บริการ 24 ชั่วโมง
          </p>
        </div>
      </div>
    </section>
  )
}
