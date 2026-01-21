import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ArrowRight, MapPin, Users, Award, Sparkles } from "lucide-react"

export default function Home() {
  const featuredTours = [
    {
      title: "Jaipur City Tour",
      description: "Explore the Pink City including City Palace, Jantar Mantar, and Hawa Mahal",
      price: "₹3,999",
      duration: "1 Day",
      image: "/jaipur-city-palace-hawa-mahal.jpg",
    },
    {
      title: "Udaipur Heritage",
      description: "Marvel at the white city with lake palaces and romantic ambiance",
      price: "₹5,999",
      duration: "2 Days",
      image: "/udaipur-lake-palace.jpg",
    },
    {
      title: "Desert Safari",
      description: "Camel safari in the golden Thar Desert with traditional camp experience",
      price: "₹4,999",
      duration: "1 Day",
      image: "/rajasthan-desert-safari-camel.jpg",
    },
    {
      title: "Jodhpur Blue City",
      description: "Walk through blue-painted streets and visit the magnificent Mehrangarh Fort",
      price: "₹4,499",
      duration: "1 Day",
      image: "/jodhpur-blue-city-mehrangarh-fort.jpg",
    },
  ]

  const stats = [
    { number: "5000+", label: "Happy Travelers" },
    { number: "50+", label: "Tour Packages" },
    { number: "15", label: "Years Experience" },
    { number: "24/7", label: "Customer Support" },
  ]

  return (
    <>
      <Header />

      <main className="bg-background">
        {/* Hero Section */}
        <section className="relative min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 z-0"
            style={{
              backgroundImage:
                "url(/placeholder.svg?height=800&width=1200&query=Rajasthan Palace Fort Desert Landscape)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: 0.4,
            }}
          />
          <div className="absolute inset-0 z-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center md:text-left">
            <h1 className="section-title text-primary-foreground mb-4">Discover the Golden Land of Rajasthan</h1>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mb-8 text-balance">
              Experience majestic palaces, vibrant culture, golden deserts, and timeless traditions with our curated
              tour packages.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/packages" className="btn-primary">
                Explore Packages <ArrowRight size={20} />
              </Link>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta !bg-green-500 justify-center"
              >
                Book on WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-primary text-primary-foreground py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl md:text-4xl font-serif font-bold mb-2">{stat.number}</div>
                  <div className="text-sm md:text-base opacity-90">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Tours */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="section-title mb-4">Featured Tours</h2>
              <p className="section-subtitle">Choose from our most popular Rajasthan experiences</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredTours.map((tour, i) => (
                <div
                  key={i}
                  className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <img src={tour.image || "/placeholder.svg"} alt={tour.title} className="w-full h-40 object-cover" />
                  <div className="p-4">
                    <h3 className="font-serif font-bold text-lg mb-2 text-foreground">{tour.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{tour.description}</p>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-primary font-bold">{tour.price}</span>
                      <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">{tour.duration}</span>
                    </div>
                    <Link href="/tours" className="btn-secondary w-full text-center text-sm py-2">
                      Learn More
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="bg-secondary/10 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="section-title mb-4">Why Choose Rajasthan Tours?</h2>
              <p className="section-subtitle">Excellence in every experience</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Award, title: "Expert Guides", desc: "Knowledgeable local guides with years of experience" },
                {
                  icon: Sparkles,
                  title: "Curated Experiences",
                  desc: "Handpicked destinations and authentic cultural moments",
                },
                { icon: Users, title: "Small Groups", desc: "Intimate group sizes for personalized attention" },
                {
                  icon: MapPin,
                  title: "Flexible Itineraries",
                  desc: "Customizable packages to match your preferences",
                },
              ].map((feature, i) => {
                const Icon = feature.icon
                return (
                  <div key={i} className="text-center">
                    <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
                      <Icon className="text-primary" size={32} />
                    </div>
                    <h3 className="font-serif font-bold text-lg mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-foreground text-primary-foreground py-16 md:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-primary-foreground">
              Ready to Explore Rajasthan?
            </h2>
            <p className="text-lg opacity-90 mb-8">Contact us today to book your unforgettable adventure!</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta !bg-green-500 justify-center"
              >
                WhatsApp Us <ArrowRight size={20} />
              </a>
              <a href="tel:+919876543210" className="btn-cta !bg-primary justify-center">
                Call Now <Phone size={20} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

import { Phone } from "lucide-react"
