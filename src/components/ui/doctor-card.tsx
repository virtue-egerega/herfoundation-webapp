"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import Image from "next/image"
import { BookUser, Calendar, MapPin } from "lucide-react"

interface DoctorCardProps {
  name: string
  email: string
  specialty: string
  image: string
  rating: number
  experience: string
  city:string
  years:number
  className?: string
}

export function DoctorCard({
  name,
  email,
  image,
  rating,
  years,
  city,
  experience,
  className
}: DoctorCardProps) {
  return (
    <Card className={cn("overflow-hidden pt-0", className)}>
      <div className="relative h-64 w-full">
        <Image
          src={image}
          alt={`Dr. ${name}`}
          fill
          className="object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = '/api/placeholder/300/400';
          }}
        />
      </div>
      <CardContent className="">
        <h3 className="text-xl font-semibold">{name}</h3>
        <span>{email}</span>
        <div className="flex items-center gap-2 mb-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <span
                key={i}
                className={cn(
                  "text-sm",
                  i < rating ? "text-primary" : "text-primary-50"
                )}
              >
                ★
              </span>
            ))}
          </div>
          <span className="text-sm text-muted-foreground">({rating}.0)</span>
        </div>
        <div className="flex gap-2 py-3">
          <span className="text-xs flex gap-1">
            <MapPin size={16} className="text-primary"/>
            {city}
          </span>
          <span className="text-xs flex gap-1">
            <Calendar size={16} className="text-primary"/>
            {years} years
          </span>
        </div>
        <p className="text-sm text-muted-foreground mb-4">{experience}</p>
        <div className="flex gap-2 mb-8">
          <span className="text-xs flex gap-1 text-primary bg-primary-50 rounded-full px-4 py-1">
            <BookUser size={12} className="text-primary"/>
            Board Certified
          </span>
          <span className="text-xs flex gap-1 text-primary bg-primary-50 rounded-full px-4 py-1">
            <BookUser size={12} className="text-primary"/>
            ACCG Fellow
          </span>
        </div>
        <Button className="w-full rounded-full">Book Consultation</Button>
      </CardContent>
    </Card>
  )
}
