'use client'
import { DoctorCard } from "@/components/ui/doctor-card"
import { SectionWrapper } from "@/components/ui/section-wrapper"
import { Button } from "@/components/ui/button"

const doctors = [
  {
    name: "Dr. Sarah Johnson",
    email:'doctorsarah@gmail.com',
    specialty: "Gynecologist",
    image: "/expert1.png",
    rating: 5,
    city:'Lagos, LG',
    years:15,
    experience: "15 years of experience in women’s health and menstrual wellness at 567 Bloom Street, Lagos, Nigeria."
  },
  {
    name: "Dr. Michael Chen",
    email:'doctormicheal@gmail.com',
    specialty: "Family Medicine",
    image: "/expert2.png",
    rating: 3,
    city:'Port Harcourt, PH',
    years:8,
    experience: "8 years of experience in pelvic floor therapy. Restore Health Center, Port Harcourt, Nigeria."
  },
  {
    name: "Dr. Emily Rodriguez",
    email:'doctoremily@gmail.com',
    specialty: "Pediatrician",
    image: "/expert3.jpg",
    rating: 2,
    city:'Lagos, LG',
    years:16,
    experience: "16 years of experience in maternal and Child Health. Harmony Clinic, Lagos, Nigeria."
  }
]

import { useState } from "react"

export function DoctorsSection() {
  const [active, setActive] = useState<number>(1)

  return (
    <SectionWrapper className="bg-white" id="doctors">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Meet Our Expert Doctors
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Our team of board-certified specialists is dedicated to providing personalized, 
compassionate care for every stage of your health journey.
        </p>
      </div>
      <div className="flex gap-4 flex-wrap justify-center pb-10">
        <Button 
          size="lg"
          variant={active === 1 ? "default" : "outline"}
          className={`${active === 1 ?'text-white':'text-primary border-primary'} rounded-full`}
          onClick={() => setActive(1)}
        >
          All
        </Button>
        <Button 
          size="lg"
          variant={active === 2 ? "default" : "outline"}
          className={`${active === 2 ?'text-white':'text-primary border-primary'} rounded-full`}
          onClick={() => setActive(2)}
        >
          Gynecologist
        </Button>
        <Button 
          size="lg"
          variant={active === 3 ? "default" : "outline"}
          className={`${active === 3 ?'text-white':'text-primary border-primary'} rounded-full`}
          onClick={() => setActive(3)}
        >
          Fertility Expert
        </Button>
        <Button 
          size="lg"
          variant={active === 4 ? "default" : "outline"}
          className={`${active === 4?'text-white':'text-primary border-primary'} rounded-full`}
          onClick={() => setActive(4)}
        >
          Nutritionist
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {doctors.map((doctor, index) => (
          <DoctorCard
            key={index}
            name={doctor.name}
            specialty={doctor.specialty}
            email={doctor.email}
            image={doctor.image}
            rating={doctor.rating}
            years={doctor.years}
            city={doctor.city}
            experience={doctor.experience}
          />
        ))}
      </div>
    </SectionWrapper>
  )
}
