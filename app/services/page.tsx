import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CheckCircle, Navigation, Users, Shield, MapPin, HeadphonesIcon } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Our Services - Rajasthan Tours",
  description:
    "Discover our comprehensive tour services including guided tours, hotel arrangements, transportation, travel insurance, and 24/7 customer support.",
}

export default function Services() {
  const services = [
    {
      icon: Navigation,
      title: "Guided Tours",
      description: "Expert local guides who share deep knowledge of Rajasthan's history, culture, and hidden gems.",
      features: ["Professional Guides", "Multi-language Support", "Off-beaten Path", "Local Insights"],
    },
    {
      icon: MapPin,
      title: "Hotel Arrangements",
      description: "Curated accommodation from budget-friendly to luxury hotels in prime locations.",
      features: ["5-Star Hotels", "Heritage Palaces", "Budget Options", "Best Locations"],
    },
    {
      icon: Users,
      title: "Group Tours",
      description: "Small group tours (6-20 people) for better experience and social connections.",
      features: ["Small Groups", "Group Discounts", "Shared Experiences", "Social Activities"],
    },
    {
      icon: HeadphonesIcon,
      title: "24/7 Support",
      description: "Round-the-clock customer support via WhatsApp, phone, and email.",
      features: ["WhatsApp Support", "Emergency Hotline", "Quick Response", "Multilingual"],
    },
    {
      icon: Shield,
      title: "Travel Insurance",
      description: "Comprehensive travel insurance packages for safety and peace of mind.",
      features: ["Medical Coverage", "Flight Insurance", "Baggage Protection", "Emergency Evacuation"],
    },
    {
      icon: CheckCircle,
      title: "Customization",
      description: "Fully customizable itineraries tailored to your interests and schedule.",
      features: ["Flexible Dates", "Custom Routes", "Special Interests", "Budget Planning"],
    },
  ]

  return (
    <>
      <Header />

      <main className="bg-background">
        {/* Hero */}
        <section className="relative min-h-[300px] flex items-center justify-center bg-accent">
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-accent-foreground mb-4">Our Services</h1>
            <p className="text-lg text-accent-foreground/90">
              Comprehensive tour services designed for your comfort and convenience
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, i) => {
                const Icon = service.icon
                return (
                  <div
                    key={i}
                    className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="p-3 bg-primary/10 rounded-full w-fit mb-4">
                      <Icon className="text-primary" size={32} />
                    </div>
                    <h3 className="font-serif font-bold text-xl mb-3">{service.title}</h3>
                    <p className="text-muted-foreground mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, j) => (
                        <li key={j} className="flex items-center gap-2 text-sm">
                          <CheckCircle size={16} className="text-primary flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Why Our Services */}
        <section className="bg-primary/10 py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="section-title mb-8 text-center">Why Choose Our Services?</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: "Quality Assurance",
                  items: [
                    "Vetted and trained guides",
                    "High-quality accommodations",
                    "Reliable transportation",
                    "Secure bookings",
                  ],
                },
                {
                  title: "Value for Money",
                  items: [
                    "Competitive pricing",
                    "All-inclusive packages",
                    "No hidden charges",
                    "Group discounts available",
                  ],
                },
                {
                  title: "Personalized Experience",
                  items: [
                    "Customizable itineraries",
                    "Small group tours",
                    "Special requests accommodated",
                    "Flexible scheduling",
                  ],
                },
                {
                  title: "Complete Support",
                  items: [
                    "Pre-tour consultation",
                    "24/7 customer support",
                    "Travel insurance options",
                    "Post-tour assistance",
                  ],
                },
              ].map((section, i) => (
                <div key={i}>
                  <h3 className="font-serif font-bold text-lg mb-4 text-primary">{section.title}</h3>
                  <ul className="space-y-3">
                    {section.items.map((item, j) => (
                      <li key={j} className="flex items-center gap-2">
                        <CheckCircle size={18} className="text-primary flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-foreground text-primary-foreground py-16 md:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Ready to Experience Our Services?</h2>
            <p className="text-lg opacity-90 mb-8">Contact us to discuss your tour requirements and get a free quote</p>
            <Link href="/contact" className="btn-primary">
              Get Free Quote
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
