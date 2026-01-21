"use client"

import type React from "react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Phone, MessageCircle, MapPin, Clock, Mail, Send } from "lucide-react"
import { useState } from "react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // WhatsApp message pre-filled with form data
    const message = `Hello! I'm interested in your Rajasthan tours.\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nPreferred Destination: ${formData.destination}\n\nMessage: ${formData.message}`
    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/919876543210?text=${encodedMessage}`, "_blank")
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: "+91 9876543210",
      link: "tel:+919876543210",
      linkText: "Call Us",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      details: "+91 9876543210",
      link: "https://wa.me/919876543210",
      linkText: "Chat on WhatsApp",
    },
    {
      icon: Mail,
      title: "Email",
      details: "info@rajasthantours.com",
      link: "mailto:info@rajasthantours.com",
      linkText: "Send Email",
    },
    {
      icon: MapPin,
      title: "Address",
      details: "Jaipur, Rajasthan, India",
      link: "#",
      linkText: "View on Map",
    },
  ]

  const workingHours = [
    { day: "Monday - Friday", hours: "9:00 AM - 6:00 PM" },
    { day: "Saturday", hours: "10:00 AM - 4:00 PM" },
    { day: "Sunday", hours: "By Appointment" },
    { day: "Holidays", hours: "Available on Call" },
  ]

  return (
    <>
      <Header />

      <main className="bg-background">
        {/* Hero */}
        <section className="relative min-h-[300px] flex items-center justify-center bg-accent">
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-accent-foreground mb-4">Contact Us</h1>
            <p className="text-lg text-accent-foreground/90">
              Get in touch with our team. We're here to help plan your perfect Rajasthan adventure!
            </p>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactInfo.map((info, i) => {
                const Icon = info.icon
                return (
                  <div
                    key={i}
                    className="bg-card border border-border rounded-lg p-6 text-center hover:shadow-lg transition-shadow"
                  >
                    <div className="p-3 bg-primary/10 rounded-full w-fit mx-auto mb-4">
                      <Icon className="text-primary" size={32} />
                    </div>
                    <h3 className="font-serif font-bold text-lg mb-2">{info.title}</h3>
                    <p className="text-muted-foreground mb-4">{info.details}</p>
                    <a
                      href={info.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary/80 font-medium"
                    >
                      {info.linkText}
                    </a>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="bg-secondary/10 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <h2 className="section-title mb-8">Send us a Message</h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleChange}
                      className="px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <select
                      name="destination"
                      value={formData.destination}
                      onChange={handleChange}
                      className="px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">Select Destination</option>
                      <option value="Jaipur">Jaipur</option>
                      <option value="Udaipur">Udaipur</option>
                      <option value="Jodhpur">Jodhpur</option>
                      <option value="Jaisalmer">Jaisalmer</option>
                      <option value="Pushkar">Pushkar</option>
                      <option value="Mount Abu">Mount Abu</option>
                      <option value="Multiple Cities">Multiple Cities</option>
                      <option value="Custom">Custom Tour</option>
                    </select>
                  </div>

                  <textarea
                    name="message"
                    placeholder="Tell us about your tour preferences..."
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  />

                  <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                    <Send size={20} />
                    Send via WhatsApp
                  </button>
                </form>

                <p className="text-sm text-muted-foreground mt-4">
                  Your message will be sent to our WhatsApp for a quick response. We typically reply within 1 hour.
                </p>
              </div>

              {/* Working Hours & Info */}
              <div>
                <div className="bg-card border border-border rounded-lg p-8 mb-8">
                  <h3 className="font-serif font-bold text-2xl mb-6 flex items-center gap-3">
                    <Clock className="text-primary" size={32} />
                    Working Hours
                  </h3>

                  <div className="space-y-4">
                    {workingHours.map((schedule, i) => (
                      <div
                        key={i}
                        className="flex justify-between items-center pb-4 border-b border-border last:border-b-0"
                      >
                        <span className="font-medium">{schedule.day}</span>
                        <span className="text-muted-foreground">{schedule.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="space-y-3">
                  <h3 className="font-serif font-bold text-lg mb-4">Quick Actions</h3>

                  <a
                    href="https://wa.me/919876543210?text=Hello! I want to book a tour."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-cta !bg-green-500 !justify-center w-full"
                  >
                    <MessageCircle size={20} />
                    Chat on WhatsApp
                  </a>

                  <a href="tel:+919876543210" className="btn-cta !bg-secondary !justify-center w-full">
                    <Phone size={20} />
                    Call Now
                  </a>

                  <a
                    href="https://wa.me/919876543210?text=I'm interested in a custom tour package. Can you help me plan?"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary !justify-center w-full"
                  >
                    Custom Tour Inquiry
                  </a>
                </div>

                {/* Response Time */}
                <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mt-6">
                  <p className="text-sm text-foreground">
                    <span className="font-bold">Average Response Time:</span> 15-30 minutes via WhatsApp, 1-2 hours via
                    email.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="section-title mb-12 text-center">Frequently Asked Questions</h2>

            <div className="space-y-4">
              {[
                {
                  q: "How do I book a tour?",
                  a: "You can book directly through our website, WhatsApp, or by calling us. Fill out our contact form or message us on WhatsApp with your preferences.",
                },
                {
                  q: "What's your cancellation policy?",
                  a: "We offer flexible cancellation policies. Most bookings can be cancelled up to 7 days before the tour date for a full refund.",
                },
                {
                  q: "Are meals included in the packages?",
                  a: "Most packages include breakfast and dinner. Lunch is typically at your own choice of local restaurants unless specified otherwise.",
                },
                {
                  q: "Can I customize a tour?",
                  a: "We specialize in custom tours. Contact us with your preferences and we'll create the perfect itinerary for you.",
                },
                {
                  q: "Do you provide travel insurance?",
                  a: "Yes, we offer comprehensive travel insurance options that can be added to any package for peace of mind.",
                },
                {
                  q: "What's the best time to visit Rajasthan?",
                  a: "October to March is ideal with pleasant weather. However, each season offers unique experiences. Contact us for season-specific recommendations.",
                },
              ].map((faq, i) => (
                <div key={i} className="bg-card border border-border rounded-lg p-6">
                  <h3 className="font-serif font-bold text-lg mb-3 text-primary">{faq.q}</h3>
                  <p className="text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-foreground text-primary-foreground py-16 md:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Ready to Start Your Adventure?</h2>
            <p className="text-lg opacity-90 mb-8">
              Don't wait! Reach out to us today and let's plan your perfect Rajasthan tour.
            </p>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Chat on WhatsApp Now
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
