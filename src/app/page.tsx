"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);

  return (
    <main className="min-h-screen bg-[#FAF8F3]">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <motion.div 
          ref={heroRef}
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.5, ease: [0.4, 0, 0.2, 1] }}
          className="absolute inset-0"
        >
          <Image
            src="/hero.png"
            alt="Premium Skincare"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent"></div>
        </motion.div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
            >
              <h1 className="text-7xl md:text-8xl lg:text-9xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif', letterSpacing: '-0.02em' }}>
                LUMINA
              </h1>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white/90 mb-6" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                Your Skin. Your Ritual.
              </h2>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
              className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl font-light"
            >
              Thoughtfully selected skincare for healthy, radiant skin.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2, duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="#products"
                className="px-8 py-4 bg-white text-[#1F2933] rounded-full font-medium text-center hover:bg-[#D8C3B5] transition-all duration-300 btn-premium"
              >
                Explore Products
              </Link>
              <Link
                href="#story"
                className="px-8 py-4 border-2 border-white text-white rounded-full font-medium text-center hover:bg-white hover:text-[#1F2933] transition-all duration-300"
              >
                Our Story
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="text-white/60"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </motion.div>
      </section>

      {/* Brand Story Section */}
      <section id="story" className="py-24 lg:py-32 px-6 lg:px-8 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
              className="relative"
            >
              <div className="aspect-[4/5] bg-[#D8C3B5]/20 rounded-lg overflow-hidden">
                <Image
                  src="/ourstory.jpg"
                  alt="Brand Story"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
            >
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#1F2933] mb-6" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                More Than Skincare
              </h2>
              <div className="space-y-6 text-lg text-[#374151] leading-relaxed">
                <p>
                  At Lumina, we believe that skincare is more than just products—it's a ritual of self-care and self-love. Our journey began with a simple belief: everyone deserves access to thoughtfully selected skincare that truly works.
                </p>
                <p>
                  We carefully curate each product in our collection, ensuring that every item meets our high standards for quality, efficacy, and safety. Our philosophy is rooted in the understanding that healthy, radiant skin comes from using the right products consistently and with intention.
                </p>
                <p>
                  When you visit Lumina, you're not just buying skincare—you're joining a community that values authenticity, education, and the transformative power of a good skincare routine.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product Categories Section */}
      <section className="py-24 lg:py-32 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#1F2933] mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              Discover Your Ritual
            </h2>
            <p className="text-xl text-[#374151] max-w-2xl mx-auto">
              Explore our curated categories designed for every step of your skincare journey
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Cleansers", description: "Gentle yet effective cleansers for a fresh start", image: "/product1.png" },
              { name: "Serums", description: "Targeted treatments for specific skin concerns", image: "/product2.png" },
              { name: "Moisturizers", description: "Hydration that lasts throughout the day", image: "/product3.png" },
              { name: "Sun Protection", description: "Daily defense against harmful UV rays", image: "/product4.png" },
              { name: "Treatments", description: "Advanced solutions for skin transformation", image: "/product1.png" },
              { name: "Body Care", description: "Luxurious care for your entire body", image: "/product2.png" }
            ].map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.1 * index, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                className="group cursor-pointer"
              >
                <Link href="/products">
                  <div className="relative aspect-[3/4] bg-[#D8C3B5]/20 rounded-lg overflow-hidden mb-6">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover img-zoom"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500"></div>
                </div>
                <h3 className="text-2xl font-bold text-[#1F2933] mb-2" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                  {category.name}
                </h3>
                <p className="text-[#374151] mb-4">{category.description}</p>
                <div className="flex items-center text-[#C6A56B] font-medium group-hover:translate-x-2 transition-transform duration-300">
                  Explore
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section id="products" className="py-24 lg:py-32 px-6 lg:px-8 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#1F2933] mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              Our Signatures
            </h2>
            <p className="text-xl text-[#374151] max-w-2xl mx-auto">
              The products that define the Lumina experience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { id: 1, name: "Brightening Serum 377", benefit: "Brightening, hydration and helps improve dark spots/uneven tone", skinType: "All skin types", image: "/serum.png" },
              { id: 2, name: "Rose Toner", benefit: "Refreshes, hydrates and balances the skin", skinType: "All skin types", image: "/rosetoner.png" },
              { id: 3, name: "Aqua Hydrating Sunscreen SPF 50+", benefit: "SPF 50+ PA++++ UV protection plus hydration", skinType: "All skin types", image: "/sunscreen.png" }
            ].map((product) => (
              <Link href="/products" key={product.name}>
                <div className="bg-white rounded-lg p-6 md:p-8 card-premium h-full">
                  <div className="relative aspect-square bg-[#D8C3B5]/20 rounded-lg mb-6 overflow-hidden w-full">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover img-zoom"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-[#1F2933] mb-2" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                    {product.name}
                  </h3>
                  <p className="text-[#C6A56B] font-medium mb-4">{product.benefit}</p>
                  <p className="text-[#374151] text-sm">Perfect for {product.skinType}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Skin Concerns Section */}
      <section id="skin-guide" className="py-24 lg:py-32 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#1F2933] mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              Find What Your Skin Needs
            </h2>
            <p className="text-xl text-[#374151] max-w-2xl mx-auto">
              Targeted solutions for your unique skin concerns
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { concern: "Acne", solution: "Clarifying treatments" },
              { concern: "Dryness", solution: "Deep hydration" },
              { concern: "Dark spots", solution: "Brightening serums" },
              { concern: "Sensitive skin", solution: "Gentle formulas" },
              { concern: "Uneven tone", solution: "Balancing products" },
              { concern: "Dullness", solution: "Radiance boosters" }
            ].map((item, index) => (
              <Link href="/skin-guide" key={item.concern}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.02 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: 0.1 * index, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                  className="bg-[#FAF8F3] rounded-lg p-8 cursor-pointer group hover:bg-[#D8C3B5]/20 transition-all duration-300 h-full"
                >
                  <h3 className="text-xl font-bold text-[#1F2933] mb-2 group-hover:text-[#C6A56B] transition-colors" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                    {item.concern}
                  </h3>
                  <p className="text-[#374151] mb-4">{item.solution}</p>
                  <div className="flex items-center text-[#C6A56B] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 lg:py-32 px-6 lg:px-8 bg-[#1F2933] text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              Why Choose Lumina
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Carefully Selected", description: "Products chosen with quality and customer needs in mind" },
              { title: "Authentic Skincare", description: "Focus on trusted and genuine products" },
              { title: "Personalized Guidance", description: "Help customers understand what works for their skin" },
              { title: "Customer Care", description: "Create a welcoming relationship beyond the product" }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.2 * index, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
              >
                <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                  {item.title}
                </h3>
                <p className="text-white/70">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lifestyle/Ritual Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 2, ease: [0.4, 0, 0.2, 1] }}
          className="absolute inset-0"
        >
          <Image
            src="/hero.png"
            alt="Skincare Ritual"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
          className="relative z-10 text-center text-white max-w-4xl px-6"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
            Skincare Is a Ritual
          </h2>
          <p className="text-2xl md:text-3xl font-light mb-8">
            Slow down. Take care. Feel confident in your skin.
          </p>
        </motion.div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 lg:py-32 px-6 lg:px-8 bg-[#FAF8F3]">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="mb-16"
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#1F2933] mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              Loved by Our Customers
            </h2>
          </motion.div>

          <div className="space-y-16">
            {[
              { quote: "My skin finally feels like my skin again.", author: "Amina" },
              { quote: "The products are gentle yet effective. My routine has never been better.", author: "Fatima" },
              { quote: "Finally, a skincare shop that understands what African skin needs.", author: "Grace" }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.2 * index, duration: 1, ease: [0.4, 0, 0.2, 1] }}
              >
                <blockquote className="text-3xl md:text-4xl font-light text-[#1F2933] italic mb-6" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                  "{testimonial.quote}"
                </blockquote>
                <cite className="text-xl text-[#C6A56B] not-italic">— {testimonial.author}</cite>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skin Journal Section */}
      <section id="journal" className="py-24 lg:py-32 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#1F2933] mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              The Skin Journal
            </h2>
            <p className="text-xl text-[#374151] max-w-2xl mx-auto">
              Expert insights for your skincare journey
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "How to Build a Simple Skincare Routine", category: "Education" },
              { title: "Understanding Your Skin Type", category: "Guide" },
              { title: "Why Sunscreen Matters Every Day", category: "Protection" }
            ].map((article) => (
              <Link href="/journal" key={article.title}>
                <div className="group cursor-pointer h-full">
                  <div className="relative aspect-[4/3] bg-[#D8C3B5]/20 rounded-lg mb-6 overflow-hidden w-full">
                    <Image
                      src="/hero.png"
                      alt={article.title}
                      fill
                      className="object-cover img-zoom"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <span className="text-[#C6A56B] text-sm font-medium mb-2 block">{article.category}</span>
                  <h3 className="text-lg md:text-xl font-bold text-[#1F2933] mb-2 group-hover:text-[#C6A56B] transition-colors" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                    {article.title}
                  </h3>
                  <div className="flex items-center text-[#1F2933] group-hover:translate-x-2 transition-transform duration-300">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Our Shop Section */}
      <section id="contact" className="py-24 lg:py-32 px-6 lg:px-8 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
              className="relative"
            >
              <div className="aspect-square bg-[#D8C3B5]/20 rounded-lg overflow-hidden">
                <Image
                  src="/hero.png"
                  alt="Our Shop"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
            >
              <h2 className="text-5xl md:text-6xl font-bold text-[#1F2933] mb-6" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                Visit Our Shop
              </h2>
              <div className="space-y-6 text-lg text-[#374151]">
                <div className="flex items-start">
                  <svg className="w-6 h-6 text-[#C6A56B] mr-4 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <div>
                    <p className="font-medium text-[#1F2933]">Location</p>
                    <p>MWENGE PLAZA, TRA Road, Dar es Salaam, Tanzania</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <svg className="w-6 h-6 text-[#C6A56B] mr-4 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="font-medium text-[#1F2933]">Opening Hours</p>
                    <p>Monday - Saturday: 9AM - 7PM</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <svg className="w-6 h-6 text-[#C6A56B] mr-4 mt-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                  </svg>
                  <div>
                    <p className="font-medium text-[#1F2933]">WhatsApp</p>
                    <p>0794773344</p>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="inline-block mt-8 px-8 py-4 bg-[#1F2933] text-white rounded-full font-medium hover:bg-[#C6A56B] transition-all duration-300 btn-premium"
                >
                  Get Directions
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.08 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 2.5, ease: [0.4, 0, 0.2, 1] }}
          className="absolute inset-0"
        >
          <Image
            src="/hero.png"
            alt="Final CTA"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
          className="relative z-10 text-center text-white max-w-4xl px-6"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
            Your Skin Deserves a Ritual.
          </h2>
          <p className="text-2xl md:text-3xl font-light mb-10">
            Discover skincare selected with care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#products"
              className="px-8 py-4 bg-white text-[#1F2933] rounded-full font-medium text-center hover:bg-[#D8C3B5] transition-all duration-300 btn-premium"
            >
              Explore Products
            </Link>
            <Link
              href="#contact"
              className="px-8 py-4 border-2 border-white text-white rounded-full font-medium text-center hover:bg-white hover:text-[#1F2933] transition-all duration-300"
            >
              Visit Our Shop
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 lg:px-8 bg-[#1F2933] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>LUMINA</h3>
              <p className="text-white/70 text-sm">
                Thoughtfully selected skincare for healthy, radiant skin. Your ritual, your glow.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-4">Navigation</h4>
              <ul className="space-y-2 text-white/70 text-sm">
                <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link href="#story" className="hover:text-white transition-colors">Our Story</Link></li>
                <li><Link href="#products" className="hover:text-white transition-colors">Products</Link></li>
                <li><Link href="#skin-guide" className="hover:text-white transition-colors">Skin Guide</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Contact</h4>
              <ul className="space-y-2 text-white/70 text-sm">
                <li>WhatsApp: 0794773344</li>
                <li>MWENGE PLAZA, Dar es Salaam</li>
                <li>Tanzania</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="https://instagram.com/luminaskintz" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-white/50 text-sm">
            <p>&copy; 2024 Lumina Skin/Beauty. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
