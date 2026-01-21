import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Heart, Target, Users, Globe } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "About Rajasthan Tours - Your Trusted Travel Partner",
  description:
    "Learn about our 15 years of expertise in providing authentic Rajasthan experiences. Meet our dedicated team and discover our mission.",
}

export default function About() {
  const team = [
    {
      name: "Raj Kumar Singh",
      role: "Founder & CEO",
      description: "20+ years of travel industry experience",
      image: "/indian-man-professional-portrait.jpg",
    },
    {
      name: "Priya Sharma",
      role: "Tour Manager",
      description: "Expert in heritage and cultural tours",
      image: "/indian-woman-professional-portrait.jpg",
    },
    {
      name: "Vikram Patel",
      role: "Adventure Specialist",
      description: "Desert safari and adventure expert",
      image: "/indian-man-adventure-guide.jpg",
    },
    {
      name: "Anjali Devi",
      role: "Customer Relations",
      description: "Ensures every guest experience is memorable",
      image: "/indian-woman-smiling-friendly.jpg",
    },
  ]

  const values = [
    {
      icon: Heart,
      title: "Authentic Experiences",
      description: "We believe in connecting travelers with genuine cultural and natural experiences.",
    },
    {
      icon: Target,
      title: "Quality Commitment",
      description: "Every tour is carefully curated to meet our high standards of excellence.",
    },
    {
      icon: Users,
      title: "Guest First",
      description: "Your satisfaction and safety are our top priorities in every journey.",
    },
    {
      icon: Globe,
      title: "Sustainable Tourism",
      description: "We support local communities and promote responsible travel practices.",
    },
  ]

  return (
    <>
      <Header />

      <main className="bg-background">
        {/* Hero Section */}
        <section className="relative min-h-[400px] flex items-center justify-center overflow-hidden bg-primary">
          <div className="absolute inset-0 z-0 opacity-10" />
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary-foreground mb-4">About Us</h1>
            <p className="text-lg text-primary-foreground/90">
              Crafting unforgettable Rajasthan experiences for over 15 years
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="section-title mb-6">Our Story</h2>
                <p className="text-lg text-muted-foreground mb-4">
                  Rajasthan Tours was founded in 2009 with a simple vision: to help travelers discover the true soul of
                  Rajasthan. What started as a small family business has grown into one of the region's most trusted
                  tour operators.
                </p>
                <p className="text-lg text-muted-foreground mb-4">
                  We believe that authentic travel experiences should be accessible, memorable, and respectful to local
                  cultures. Every tour we design is a labor of love, carefully crafted to showcase the best of
                  Rajasthan's heritage, landscapes, and people.
                </p>
                <p className="text-lg text-muted-foreground">
                  Today, we're proud to have welcomed thousands of travelers from around the world and created countless
                  cherished memories.
                </p>
              </div>
              <img src="/rajasthan-palace-hawa-mahal-cultural-heritage.jpg" alt="Rajasthan Heritage" className="rounded-lg shadow-lg" />
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="bg-secondary/10 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="section-title mb-4">Our Core Values</h2>
              <p className="section-subtitle">Principles that guide every decision we make</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, i) => {
                const Icon = value.icon
                return (
                  <div key={i} className="bg-card p-6 rounded-lg border border-border">
                    <div className="p-3 bg-primary/10 rounded-full w-fit mb-4">
                      <Icon className="text-primary" size={28} />
                    </div>
                    <h3 className="font-serif font-bold text-lg mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="section-title mb-4">Meet Our Team</h2>
              <p className="section-subtitle">Passionate professionals dedicated to your perfect journey</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, i) => (
                <div key={i} className="text-center">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-primary"
                  />
                  <h3 className="font-serif font-bold text-lg mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-2">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section className="bg-accent/10 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="section-title mb-4">Our Achievements</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { number: "5000+", label: "Satisfied Customers", desc: "From 50+ countries around the world" },
                {
                  number: "500+",
                  label: "5-Star Reviews",
                  desc: "Consistently rated excellent for service quality",
                },
                {
                  number: "15",
                  label: "Years Experience",
                  desc: "Trusted partner for authentic Rajasthan tours",
                },
              ].map((achievement, i) => (
                <div key={i} className="bg-card p-8 rounded-lg border border-border text-center">
                  <div className="text-4xl font-serif font-bold text-primary mb-2">{achievement.number}</div>
                  <h3 className="font-bold text-lg mb-2">{achievement.label}</h3>
                  <p className="text-sm text-muted-foreground">{achievement.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-foreground text-primary-foreground py-16 md:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Join Thousands of Happy Travelers</h2>
            <p className="text-lg opacity-90 mb-8">Let's create your unforgettable Rajasthan adventure together</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/packages" className="btn-primary">
                View Packages
              </Link>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
