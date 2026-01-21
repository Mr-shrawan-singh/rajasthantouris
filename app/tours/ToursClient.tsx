"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useState } from "react"
import { MapPin, Clock, Users, Star, MessageCircle, Phone } from "lucide-react"

export default function ToursClient() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const tours = [
    {
      id: 1,
      title: "Jaipur City Explorer",
      category: "heritage",
      location: "Jaipur",
      duration: "1 Day",
      groupSize: "8-15 people",
      price: "₹3,999",
      rating: 4.8,
      reviews: 234,
      description:
        "Explore the Pink City with visits to City Palace, Jantar Mantar, and the iconic Hawa Mahal. Includes local lunch and expert guide.",
      image: "/jaipur-city-palace-hawa-mahal.jpg",
      highlights: ["City Palace", "Jantar Mantar", "Hawa Mahal", "Local Market Tour"],
    },
    {
      id: 2,
      title: "Udaipur Lake Palace Romance",
      category: "heritage",
      location: "Udaipur",
      duration: "2 Days",
      groupSize: "6-12 people",
      price: "₹5,999",
      rating: 4.9,
      reviews: 389,
      description: "Experience the white city with Lake Palace, City Palace, and romantic sunset boat ride included.",
      image: "/udaipur-lake-palace.jpg",
      highlights: ["Lake Palace Boat", "City Palace", "Sunset Cruise", "Local Cuisine"],
    },
    {
      id: 3,
      title: "Thar Desert Safari Adventure",
      category: "adventure",
      location: "Jaisalmer",
      duration: "1 Day",
      groupSize: "4-20 people",
      price: "₹4,999",
      rating: 4.7,
      reviews: 456,
      description:
        "Camel safari in the golden Thar Desert with traditional camp experience, cultural performance, and authentic Rajasthani dinner.",
      image: "/rajasthan-desert-safari-camel.jpg",
      highlights: ["Camel Safari", "Desert Camp", "Cultural Show", "Desert Dinner"],
    },
    {
      id: 4,
      title: "Jodhpur Blue City Escape",
      category: "heritage",
      location: "Jodhpur",
      duration: "1 Day",
      groupSize: "8-16 people",
      price: "₹4,499",
      rating: 4.8,
      reviews: 178,
      description:
        "Walk through blue-painted streets, visit Mehrangarh Fort with breathtaking views, and explore the vibrant local bazaars.",
      image: "/jodhpur-blue-city-mehrangarh-fort.jpg",
      highlights: ["Mehrangarh Fort", "Blue Streets", "Bazaar Tour", "Clock Tower"],
    },
    {
      id: 5,
      title: "Pushkar Spiritual Journey",
      category: "cultural",
      location: "Pushkar",
      duration: "1 Day",
      groupSize: "6-12 people",
      price: "₹2,999",
      rating: 4.6,
      reviews: 145,
      description:
        "Spiritual experience at Pushkar Lake with ghats, temples, and vibrant bazaar. Perfect for those seeking cultural immersion.",
      image: "/pushkar-temple-ghat-spiritual.jpg",
      highlights: ["Pushkar Lake", "Brahma Temple", "Bazaar Shopping", "Local Guides"],
    },
    {
      id: 6,
      title: "Ajmer Dargah & Trekking",
      category: "adventure",
      location: "Ajmer",
      duration: "1 Day",
      groupSize: "5-15 people",
      price: "₹3,499",
      rating: 4.7,
      reviews: 98,
      description: "Visit the sacred Dargah Sharif and trek to Taragarh Fort with panoramic views of Ajmer city.",
      image: "/ajmer-dargah-taragarh-fort.jpg",
      highlights: ["Dargah Sharif", "Fort Trek", "City Views", "Local Cuisine"],
    },
    {
      id: 7,
      title: "Jaisalmer Golden Fort Tour",
      category: "heritage",
      location: "Jaisalmer",
      duration: "1 Day",
      groupSize: "8-14 people",
      price: "₹3,799",
      rating: 4.8,
      reviews: 267,
      description:
        "Explore the magnificent Jaisalmer Fort, havelis, and sandstone architecture. Guided tour with local historian.",
      image: "/jaisalmer-golden-fort-architecture.jpg",
      highlights: ["Jaisalmer Fort", "Patwon Ki Haveli", "Khuri Fort", "Local Bazaar"],
    },
    {
      id: 8,
      title: "Mount Abu Adventure",
      category: "adventure",
      location: "Mount Abu",
      duration: "2 Days",
      groupSize: "6-12 people",
      price: "₹4,499",
      rating: 4.7,
      reviews: 156,
      description: "Hill station escape with Dilwara Temples, Nakki Lake, and scenic hiking trails.",
      image: "/mount-abu-dilwara-temple-lake.jpg",
      highlights: ["Dilwara Temples", "Nakki Lake", "Hiking Trails", "Sunset Views"],
    },
  ]

  const categories = [
    { id: "all", label: "All Tours" },
    { id: "heritage", label: "Heritage" },
    { id: "adventure", label: "Adventure" },
    { id: "cultural", label: "Cultural" },
  ]

  const filteredTours = selectedCategory === "all" ? tours : tours.filter((t) => t.category === selectedCategory)

  return (
    <>
      <Header />

      <main className="bg-background">
        {/* Hero */}
        <section className="relative min-h-[300px] flex items-center justify-center bg-primary">
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary-foreground mb-4">
              Explore All Rajasthan Tours
            </h1>
            <p className="text-lg text-primary-foreground/90">
              From desert adventures to heritage palaces, find your perfect Rajasthan experience
            </p>
          </div>
        </section>

        {/* Filters */}
        <section className="sticky top-20 bg-background border-b border-border z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === cat.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground hover:bg-muted/80"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Tours Grid */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTours.map((tour) => (
                <div
                  key={tour.id}
                  className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <img src={tour.image || "/placeholder.svg"} alt={tour.title} className="w-full h-48 object-cover" />

                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-serif font-bold text-lg flex-1">{tour.title}</h3>
                      <span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-medium whitespace-nowrap ml-2">
                        {tour.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 mb-3">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            className={
                              i < Math.floor(tour.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                            }
                          />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {tour.rating} ({tour.reviews} reviews)
                      </span>
                    </div>

                    <p className="text-sm text-muted-foreground mb-4">{tour.description}</p>

                    <div className="space-y-2 mb-4 text-sm">
                      <div className="flex items-center gap-2 text-foreground">
                        <MapPin size={16} className="text-primary" />
                        <span>{tour.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-foreground">
                        <Clock size={16} className="text-primary" />
                        <span>{tour.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-foreground">
                        <Users size={16} className="text-primary" />
                        <span>{tour.groupSize}</span>
                      </div>
                    </div>

                    <div className="mb-4 pt-4 border-t border-border">
                      <div className="text-2xl font-serif font-bold text-primary">{tour.price}</div>
                      <p className="text-xs text-muted-foreground">per person</p>
                    </div>

                    <div className="flex gap-2">
                      <a
                        href={`https://wa.me/919876543210?text=I'm interested in ${tour.title}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 btn-cta !bg-green-500 !py-2 justify-center text-sm"
                      >
                        <MessageCircle size={16} />
                        <span className="hidden sm:inline">WhatsApp</span>
                      </a>
                      <a href="tel:+919876543210" className="flex-1 btn-cta !bg-secondary !py-2 justify-center text-sm">
                        <Phone size={16} />
                        <span className="hidden sm:inline">Call</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Custom Tours CTA */}
        <section className="bg-secondary/10 py-16 md:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="section-title mb-4">Can't Find Your Perfect Tour?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              We offer fully customizable tour packages tailored to your preferences and budget.
            </p>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Customize Your Tour
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
