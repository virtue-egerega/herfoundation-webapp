import { Card, CardContent } from "@/components/ui/card"
import { SectionWrapper } from "@/components/ui/section-wrapper"
import { cn } from "@/lib/utils"

const testimonials = [
  {
    name: "Sarah M.",
    location: "New York",
    rating: 5,
    text: "Best doctor from women, women have experienced their health with our care.",
    avatar: "/avatar-1.jpg"
  },
  {
    name: "Jennifer L.",
    location: "California", 
    rating: 5,
    text: "Exceptional care and attention to detail. The staff made me feel comfortable throughout my entire treatment.",
    avatar: "/avatar-2.jpg"
  },
  {
    name: "Maria R.",
    location: "Texas",
    rating: 5,
    text: "Professional, caring, and knowledgeable. I couldn't ask for better healthcare providers.",
    avatar: "/avatar-3.jpg"
  }
]

export function TestimonialsSection() {
  return (
    <SectionWrapper className="bg-gray-50">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          What Our Patients Say
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Real stories from women who have transformed their health with our care.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <Card key={index} className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              {/* Star Rating */}
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className={cn(
                      "text-lg",
                      i < testimonial.rating ? "text-yellow-400" : "text-gray-300"
                    )}
                  >
                    ★
                  </span>
                ))}
              </div>
              
              {/* Testimonial Text */}
              <p className="text-gray-700 mb-6 leading-relaxed">
                &quot;{testimonial.text}&quot;
              </p>
              
              {/* Author Info */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground font-semibold text-sm">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-sm">{testimonial.name}</p>
                  <p className="text-xs text-gray-500">{testimonial.location}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  )
}
