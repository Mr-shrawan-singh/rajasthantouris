"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Calendar, User, ArrowRight, Search } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function BlogClient() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const blogPosts = [
    {
      id: 1,
      title: "The Ultimate Guide to Jaipur's Hidden Gems",
      excerpt:
        "Discover the lesser-known attractions in the Pink City that tourists often miss. From secret gardens to local bazaars, explore authentic Jaipur.",
      category: "Destination Guide",
      author: "Priya Sharma",
      date: "Jan 10, 2026",
      image: "/jaipur-hawa-mahal-pink-city-guide.jpg",
      readTime: "8 min read",
    },
    {
      id: 2,
      title: "Best Time to Visit Rajasthan: A Complete Calendar",
      excerpt:
        "Learn about seasonal changes, weather patterns, and events throughout the year. Plan your perfect Rajasthan adventure with our comprehensive guide.",
      category: "Travel Tips",
      author: "Raj Kumar Singh",
      date: "Jan 8, 2026",
      image: "/rajasthan-desert-sunset-best-time.jpg",
      readTime: "10 min read",
    },
    {
      id: 3,
      title: "Camel Safari Experience: What You Need to Know",
      excerpt:
        "Everything about Thar Desert camel safaris - what to expect, how to prepare, best locations, and insider tips for an unforgettable adventure.",
      category: "Adventure",
      author: "Vikram Patel",
      date: "Jan 6, 2026",
      image: "/thar-desert-camel-safari-sunset.jpg",
      readTime: "7 min read",
    },
    {
      id: 4,
      title: "Rajasthani Cuisine: A Culinary Journey",
      excerpt:
        "Explore the rich flavors of Rajasthani food. From dal baati to gatte ki sabzi, discover the traditional dishes you must try during your visit.",
      category: "Culture",
      author: "Anjali Devi",
      date: "Jan 4, 2026",
      image: "/rajasthani-cuisine-traditional-food-meal.jpg",
      readTime: "9 min read",
    },
    {
      id: 5,
      title: "Palace Etiquette: How to Respect Rajasthan's Heritage Sites",
      excerpt:
        "Learn about proper etiquette when visiting historical palaces, temples, and heritage sites in Rajasthan. Be a respectful and mindful traveler.",
      category: "Culture",
      author: "Priya Sharma",
      date: "Jan 2, 2026",
      image: "/rajasthan-palace-etiquette-heritage.jpg",
      readTime: "6 min read",
    },
    {
      id: 6,
      title: "Photography Guide: Capturing Rajasthan's Beauty",
      excerpt:
        "Tips and tricks for photographing Rajasthan's stunning landscapes, palaces, and people. Best spots, times, and techniques for amazing shots.",
      category: "Travel Tips",
      author: "Vikram Patel",
      date: "Dec 30, 2025",
      image: "/rajasthan-photography-spots-landscape.jpg",
      readTime: "12 min read",
    },
    {
      id: 7,
      title: "Udaipur Love Story: A Romantic Getaway",
      excerpt:
        "Planning a romantic escape? Discover why Udaipur is called the Venice of the East and how to make it an unforgettable romantic experience.",
      category: "Destination Guide",
      author: "Anjali Devi",
      date: "Dec 28, 2025",
      image: "/udaipur-romantic-lake-palace-sunset.jpg",
      readTime: "8 min read",
    },
    {
      id: 8,
      title: "Budget Travel in Rajasthan: Save Money Without Compromising",
      excerpt:
        "Travel Rajasthan on a budget with our practical tips for affordable hotels, cheap eats, and free attractions without missing out on experiences.",
      category: "Travel Tips",
      author: "Raj Kumar Singh",
      date: "Dec 26, 2025",
      image: "/rajasthan-budget-travel-affordable.jpg",
      readTime: "11 min read",
    },
  ]

  const categories = ["all", "Destination Guide", "Travel Tips", "Adventure", "Culture"]

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === "all" || post.category === selectedCategory
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <>
      <Header />

      <main className="bg-background">
        {/* Hero */}
        <section className="relative min-h-[300px] flex items-center justify-center bg-secondary">
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-secondary-foreground mb-4">
              Rajasthan Travel Blog
            </h1>
            <p className="text-lg text-secondary-foreground/90">
              Travel tips, destination guides, and unforgettable stories
            </p>
          </div>
        </section>

        {/* Search & Filter */}
        <section className="bg-background border-b border-border sticky top-20 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {/* Search Box */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-3 text-muted-foreground" size={20} />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === cat
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground hover:bg-muted/80"
                  }`}
                >
                  {cat === "all" ? "All Posts" : cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {filteredPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post) => (
                  <article
                    key={post.id}
                    className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full h-48 object-cover" />

                    <div className="p-6 flex flex-col h-full">
                      <div className="mb-3">
                        <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium">
                          {post.category}
                        </span>
                      </div>

                      <h3 className="font-serif font-bold text-lg mb-3 flex-grow">{post.title}</h3>

                      <p className="text-sm text-muted-foreground mb-4">{post.excerpt}</p>

                      <div className="flex items-center justify-between text-xs text-muted-foreground mb-4 pt-4 border-t border-border">
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <User size={14} />
                            {post.author}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar size={14} />
                            {post.date}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-primary">{post.readTime}</span>
                        <a
                          href={`/blog/${post.id}`}
                          className="text-primary hover:text-primary/80 font-medium flex items-center gap-1"
                        >
                          Read More <ArrowRight size={14} />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">No articles found matching your search.</p>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter */}
        <section className="bg-primary/10 py-16 md:py-20">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="section-title mb-4">Stay Updated with Travel Tips</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Subscribe to our newsletter for exclusive travel tips, destination guides, and special offers.
            </p>

            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="btn-primary">Subscribe</button>
            </form>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-foreground text-primary-foreground py-16 md:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Ready for Your Rajasthan Adventure?</h2>
            <p className="text-lg opacity-90 mb-8">Browse our tour packages and start planning your journey today</p>
            <Link href="/packages" className="btn-primary">
              View All Packages
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
