import { Button } from "@/components/ui/button"
import { SectionWrapper } from "@/components/ui/section-wrapper"
import { OptimizedImage } from "@/components/ui/optimized-image"
import { Calendar } from "lucide-react"

export function HeroSection() {
  return (
    <SectionWrapper className="bg-secondary min-h-[80vh] flex items-center">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="flex flex-col gap-8 items-center md:space-y-8 md:block">
            <div className="w-72 bg-primary-50 px-10 rounded-full flex">
              <span className="text-primary">Trusted by 10,000+ women</span>
            </div>
          <div className="flex flex-col gap-6 items-center md:items-start">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-center md:text-start">
              Your Health,{" "}
              <span className="text-primary">
                Your Journey
              </span>
              , Our Care
            </h1>
            <p className="text-lg text-center md:text-start text-gray-600 max-w-lg">
              Empowering women with personalized healthcare solutions, expert consultations, and comprehensive wellness support at every stage of life.
            </p>
          </div>
          
          <div className="flex flex-row gap-4">
            <Button 
              size="lg"
            >
              <Calendar />
              Schedule consultation
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3"
            >
              Learn More
            </Button>
          </div>

          <div className="flex gap-10">
            <div className="flex flex-col">
              <span className="font-bold text-xl">24/7</span>
              <span className="text-xl">
                Support
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl">100+</span>
              <span className="text-xl">
                Specialist
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl">95%</span>
              <span className="text-xl">
                Satisfaction
              </span>
            </div>
          </div>
        </div>

        {/* Right Content - Hero Image */}
        <div className="relative">
          <OptimizedImage
            src="/ladies_in_jean.png"
            alt="Healthcare professionals"
            fill
            className="object-cover h-[500px] w-full rounded-2xl"
            priority
            fallbackSrc="/api/placeholder/600/500"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </SectionWrapper>
  )
}
