import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CheckCircle, Users, Clock, MapPin, MessageCircle, Phone } from "lucide-react"

export const metadata = {
  title: "Tour Packages - Rajasthan Tours",
  description:
    "Explore our curated tour packages from budget to luxury. All-inclusive pricing with expert guides and quality accommodations.",
}

export default function Packages() {
  const packages = [
    {
      id: 1,
      name: "Explorer",
      duration: "3 Days / 2 Nights",
      price: "₹8,999",
      originalPrice: "₹11,999",
      destinations: "Jaipur + One City",
      groupSize: "4-8 people",
      description: "Perfect introduction to Rajasthan with essentials covered",
      color: "bg-blue-50",
      borderColor: "border-blue-200",
      highlights: [
        "Accommodation in 3-star hotels",
        "Guided city tours",
        "One camel safari or palace visit",
        "All meals included",
        "Professional guide",
        "Transportation included",
        "Basic travel insurance",
      ],
      popular: false,
    },
    {
      id: 2,
      name: "Heritage",
      duration: "5 Days / 4 Nights",
      price: "₹16,999",
      originalPrice: "₹22,999",
      destinations: "Jaipur, Udaipur, Jodhpur",
      groupSize: "4-12 people",
      description: "Comprehensive heritage experience across three cities",
      color: "bg-amber-50",
      borderColor: "border-primary",
      highlights: [
        "4-star hotel accommodations",
        "Multiple palace and fort visits",
        "Expert heritage guides",
        "Traditional Rajasthani meals",
        "Bazaar shopping tours",
        "Photography stops",
        "All-inclusive package",
        "Travel insurance included",
      ],
      popular: true,
    },
    {
      id: 3,
      name: "Adventure",
      duration: "4 Days / 3 Nights",
      price: "₹13,999",
      originalPrice: "₹18,999",
      destinations: "Jaisalmer + Jodhpur",
      groupSize: "4-15 people",
      description: "Thrilling desert adventures and cultural experiences",
      color: "bg-orange-50",
      borderColor: "border-orange-200",
      highlights: [
        "Desert safari accommodations",
        "2 camel safaris",
        "Cultural performance evening",
        "Fort trekking",
        "Desert camping experience",
        "Authentic Rajasthani food",
        "Photography guide",
        "Adventure insurance",
      ],
      popular: false,
    },
    {
      id: 4,
      name: "Luxury",
      duration: "7 Days / 6 Nights",
      price: "₹34,999",
      originalPrice: "₹49,999",
      destinations: "5 Cities Grand Tour",
      groupSize: "2-8 people",
      description: "Ultimate luxury experience with premium services",
      color: "bg-purple-50",
      borderColor: "border-purple-200",
      highlights: [
        "5-star luxury hotel stays",
        "Exclusive palace stays",
        "Private guided tours",
        "Gourmet dining experiences",
        "Spa and wellness activities",
        "VIP access to attractions",
        "Personal concierge service",
        "Premium travel insurance",
        "Complimentary airport transfers",
      ],
      popular: false,
    },
    {
      id: 5,
      name: "Spiritual",
      duration: "4 Days / 3 Nights",
      price: "₹11,999",
      originalPrice: "₹16,999",
      destinations: "Pushkar, Ajmer, Jodhpur",
      groupSize: "4-10 people",
      description: "Spiritual and cultural immersion in sacred sites",
      color: "bg-green-50",
      borderColor: "border-green-200",
      highlights: [
        "Temple and dargah visits",
        "Yoga and meditation sessions",
        "Spiritual guide accompaniment",
        "Vegetarian cuisine",
        "Pilgrimage to sacred sites",
        "Ashram stays",
        "Ceremony participation",
        "Spiritual reading materials",
      ],
      popular: false,
    },
    {
      id: 6,
      name: "Family",
      duration: "6 Days / 5 Nights",
      price: "₹18,999",
      originalPrice: "₹26,999",
      destinations: "Jaipur, Udaipur, Mount Abu",
      groupSize: "4-12 people",
      description: "Fun-filled family adventure with activities for all ages",
      color: "bg-pink-50",
      borderColor: "border-pink-200",
      highlights: [
        "Family-friendly hotels",
        "Kid-appropriate activities",
        "Easy-paced itineraries",
        "Adventure park visits",
        "Lake activities",
        "Interactive museum tours",
        "Shopping and entertainment",
        "Family group discounts",
      ],
      popular: false,
    },
  ]

  return (
    <>
      <Header />

      <main className="bg-background">
        {/* Hero */}
        <section className="relative min-h-[300px] flex items-center justify-center bg-primary">
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary-foreground mb-4">Tour Packages</h1>
            <p className="text-lg text-primary-foreground/90">All-inclusive packages for every budget and preference</p>
          </div>
        </section>

        {/* Packages Grid */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {packages.map((pkg) => (
                <div
                  key={pkg.id}
                  className={`${pkg.color} border-2 ${pkg.borderColor} rounded-lg overflow-hidden relative transition-transform hover:scale-105 ${
                    pkg.popular ? "shadow-xl" : ""
                  }`}
                >
                  {pkg.popular && (
                    <div className="absolute top-0 left-0 right-0 bg-primary text-primary-foreground py-2 text-center font-bold text-sm">
                      MOST POPULAR
                    </div>
                  )}

                  <div className={`p-6 ${pkg.popular ? "pt-14" : ""}`}>
                    <h3 className="font-serif font-bold text-2xl mb-2">{pkg.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{pkg.description}</p>

                    <div className="mb-6">
                      <div className="flex items-baseline gap-2 mb-1">
                        <span className="text-3xl font-serif font-bold text-primary">{pkg.price}</span>
                        <span className="text-sm line-through text-muted-foreground">{pkg.originalPrice}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">per person</p>
                    </div>

                    <div className="space-y-3 mb-6 pb-6 border-b border-border/30">
                      <div className="flex items-center gap-2 text-sm">
                        <Clock size={16} className="text-primary" />
                        <span>{pkg.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin size={16} className="text-primary" />
                        <span>{pkg.destinations}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Users size={16} className="text-primary" />
                        <span>{pkg.groupSize}</span>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-bold mb-3 text-sm">What's Included:</h4>
                      <ul className="space-y-2">
                        {pkg.highlights.map((highlight, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <CheckCircle size={14} className="text-primary mt-0.5 flex-shrink-0" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex gap-2">
                      <a
                        href={`https://wa.me/919876543210?text=I'm interested in the ${pkg.name} package`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 btn-cta !bg-green-500 justify-center"
                      >
                        <MessageCircle size={18} />
                        <span>Book Now</span>
                      </a>
                      <a href="tel:+919876543210" className="flex-1 btn-cta !bg-secondary justify-center">
                        <Phone size={18} />
                        <span>Call</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Section */}
        <section className="bg-secondary/10 py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="section-title mb-12 text-center">Why Our Packages Are Special</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "All-Inclusive",
                  desc: "Hotels, meals, guides, transport, and insurance all included in the price",
                },
                {
                  title: "Best Value",
                  desc: "Save 20-30% compared to booking individually through the package",
                },
                {
                  title: "Hassle-Free",
                  desc: "Everything is arranged - just pack and enjoy your adventure",
                },
              ].map((feature, i) => (
                <div key={i} className="text-center">
                  <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
                    <CheckCircle className="text-primary" size={32} />
                  </div>
                  <h3 className="font-serif font-bold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-foreground text-primary-foreground py-16 md:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Need a Custom Package?</h2>
            <p className="text-lg opacity-90 mb-8">
              We can customize any package to match your preferences, timeline, and budget
            </p>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Create Custom Package
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
