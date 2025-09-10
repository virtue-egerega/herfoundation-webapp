"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { SectionWrapper } from "@/components/ui/section-wrapper"
import Image from "next/image"
import { ArrowRight, BookOpen } from "lucide-react"

const educationCards = [
  {
    title: "Understanding Reproductive Health",
    description: "A comprehensive guide to reproductive health, covering everything from menstrual health to fertility planning.",
    image: "/h1.png",
    category: "Women's Health"
  },
  {
    title: "Mental Health & Wellness",
    description: "Explore strategies for maintaining mental wellness, managing stress, and building emotional resilience.",
    image: "/h2.png",
    category: "Wellness"
  },
  {
    title: "Preventive Care Essentials",
    description: "Learn about essential screenings, vaccinations, and lifestyle choices for optimal long-term health.",
    image: "/h3.png",
    category: "Prevention"
  }
]

export function HealthEducationSection() {
  return (
    <SectionWrapper className="" id="services">
      <div className="text-center mb-12 flex flex-col md:gap-10 pb-5">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Health Education & Resources
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Stay informed with our latest articles, guides, and expert insights on women&apos;s health topics that matter to you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {educationCards.map((card, index) => (
          <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow pt-0">
            <div className="relative h-48 w-full">
              <Image
                src={card.image}
                alt={card.title}
                fill
                className="object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = '/api/placeholder/400/300';
                }}
              />
            </div>
            <div className="flex items-center px-6 gap-2">
              <BookOpen className="text-primary" size={20} />
              <span className="bg-border rounded-full px-5">
                <span className="text-[11px]">
                  {card.category}
                </span>
              </span>
            </div>
            <CardHeader>
              <CardTitle className="text-xl">{card.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">{card.description}</p>
            </CardContent>
            <div className="px-3">
              <Button 
                variant="link"
              >
                Read More
                <ArrowRight />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <div className="text-center mt-12">
        <Button 
          size="lg"
          variant='outline'
          className="border-primary text-primary"
        >
          View All Articles
        </Button>
      </div>
    </SectionWrapper>
  )
}
