import { Button } from "@/components/ui/button"
import { SectionWrapper } from "@/components/ui/section-wrapper"

export function CTASection() {
  return (
    <SectionWrapper className="bg-primary text-primary-foreground">
      <div className="text-center max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
          Ready to Take Control of Your Health?
        </h2>
        <p className="text-xl text-pink-100 mb-8 leading-relaxed">
          Join thousands of women who have already started their journey to 
better health. Schedule your consultation today and experience 
personalized care.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-10 justify-center">
          <Button 
            size="lg"
            className="bg-white text-primary hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
          >
            Book Your Consultation
          </Button>
          <Button 
            variant="outline"
            size="lg" 
            className="border-white text-primary hover:bg-white hover:text-primary px-8 py-3 text-lg font-semibold"
          >
            Call (+234) 070-345-3746
          </Button>
        </div>
      </div>
    </SectionWrapper>
  )
}
