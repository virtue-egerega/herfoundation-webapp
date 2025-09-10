"use client"

import { SectionWrapper } from "@/components/ui/section-wrapper"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function WhoWeAreSection() {
  return (
    <SectionWrapper className=" relative bg-[url('/doc.png')] text-secondary-foreground bg-repeat-none bg-cover" id="about">
        <div className="opacity-60 bg-black absolute top-0 left-0 w-screen h-full z-0"> </div>
      <div className="lg:py-10 lg:gap-16 flex flex-col relative z-10">
        {/* Left Content */}
        <div className="space-y-6 flex flex-col justify-center gap-5 items-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center text-white">
            Who we Are
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed text-center md:w-[70%]">
            Her Foundation is a women-focused NGO delivering vital healthcare services to underserved communities. So far, we have reached over 50 communities, bringing medical care, education, and support to empower women and improve their well-being.
          </p>
        </div>

        {/* Right Content - Team Images */}
        <div className="">
          <div className="flex justify-around">
            {
              [1,2,3].map((el,ind)=>(

                <div className="w-[32%] rounded-lg overflow-hidden flex flex-col gap-6" key={ind}>
                  <div className="relative h-60 w-full rounded-lg overflow-hidden shadow-lg">
                    <Image
                      src={`/doc${el}.png`}
                      alt="Healthcare team member"
                      fill
                      className="object-cover object-center"
                    />
                  </div>
                  <h2 className="font-bold text-2xl text-white text-center">Outreach to sri lanka</h2>
                </div>
              ))
            }
          </div>
          
        </div>
      </div>
    </SectionWrapper>
  )
}
