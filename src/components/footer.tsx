import Image from "next/image"
import Link from "next/link"

const footerSections = [
  {
    title: "Her Foundation",
    links: [
      { name: "About Us", href: "#about" },
      { name: "Our Mission", href: "#mission" },
      { name: "Leadership Team", href: "#team" },
      { name: "Careers", href: "#careers" },
    ]
  },
  {
    title: "Services",
    links: [
      { name: "Women's Health", href: "#womens-health" },
      { name: "Family Medicine", href: "#family-medicine" },
      { name: "Preventive Care", href: "#preventive-care" },
      { name: "Mental Health", href: "#mental-health" },
    ]
  },
  {
    title: "Resources",
    links: [
      { name: "Health Education", href: "#education" },
      { name: "Patient Portal", href: "#portal" },
      { name: "Insurance", href: "#insurance" },
      { name: "FAQs", href: "#faqs" },
    ]
  },
  {
    title: "Contact",
    links: [
      { name: "Book Appointment", href: "#appointment" },
      { name: "Emergency Care", href: "#emergency" },
      { name: "Contact Us", href: "#contact" },
      { name: "Locations", href: "#locations" },
    ]
  }
]

export function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {footerSections.map((section, index) => (
            <div key={index}>
              <div className="flex gap-1">
                
              {
                index === 0 && (
                  <Image
                    src="/logo.png"
                    alt="Her foundation logo"
                    width={100}
                    height={100}
                    className="w-7 h-7 object-contain object-center"
                  />
                )
              }
              <h3 className="text-lg font-semibold">{section.title}</h3>
              </div>
              {index === 0 && (
                <p className="text-sm text-gray-400 mt-4">
                  Empowering women with 
comprehensive healthcare solutions 
and personalized care.
                </p>
              )}
              {
                (index !== 0 && index !== 3) && (
                  <ul className="mt-2">
                    {section.links.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <Link
                          href={link.href}
                          className="text-gray-300 hover:text-white transition-colors text-sm"
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )
              }
              {
                index === 3 && (
                  <p className="text-sm text-gray-400 mt-2">
                    Phone: +234 817 000 1111 <br/>
                    Email: hello@herfoundation.com<br/>
                    24/7 Support Available
                  </p>
                )
              }
            </div>
          ))}
        </div>
        
        <div className="mt-32 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-center items-center">
            
            <p className="text-sm text-gray-400">
              © 2025 Her Foundation. All rights reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
