"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FAF8F3]">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: [0.4, 0, 0.2, 1] }}
          className="absolute inset-0"
        >
          <Image
            src="/hero.png"
            alt="Our Story"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
          className="relative z-10 text-center text-white max-w-4xl px-6"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
            More Than Skincare
          </h1>
          <p className="text-xl md:text-2xl font-light">
            Our journey, our philosophy, our commitment to you
          </p>
        </motion.div>
      </section>

      {/* Our Story */}
      <section className="py-24 lg:py-32 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative aspect-[4/5] bg-[#D8C3B5]/20 rounded-lg overflow-hidden w-full">
                <Image
                  src="/ourstory.jpg"
                  alt="Our Story"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>

            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-[#1F2933] mb-6" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                Our Story
              </h2>
              <div className="space-y-6 text-lg text-[#374151] leading-relaxed">
                <p>
                  Lumina was born from a simple belief: everyone deserves access to thoughtfully selected skincare that truly works. Our journey began with a passion for helping people achieve healthy, radiant skin through products they can trust.
                </p>
                <p>
                  We noticed that many people struggled to find the right skincare products amidst overwhelming choices and confusing marketing. That&apos;s why we created Lumina – a curated collection of skincare products selected with care, expertise, and a deep understanding of what different skin types truly need.
                </p>
                <p>
                  Today, Lumina is more than just a skincare shop. We&apos;re a community of skincare enthusiasts, educators, and believers in the power of a good skincare routine. Every product in our collection has been carefully chosen to meet our high standards for quality, efficacy, and safety.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="py-24 lg:py-32 px-6 lg:px-8 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1F2933] mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              Our Philosophy
            </h2>
            <p className="text-xl text-[#374151] max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Quality First", description: "We never compromise on quality. Every product is carefully vetted for effectiveness and safety." },
              { title: "Education", description: "We believe in empowering our customers with knowledge about skincare ingredients and routines." },
              { title: "Authenticity", description: "We only stock products we genuinely believe in and would use ourselves." },
              { title: "Inclusivity", description: "Skincare is for everyone. We cater to all skin types, tones, and concerns." },
              { title: "Sustainability", description: "We're committed to reducing our environmental impact through mindful product selection." },
              { title: "Community", description: "We're building a community of skincare enthusiasts who support and learn from each other." }
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-lg p-8"
              >
                <h3 className="text-2xl font-bold text-[#1F2933] mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                  {item.title}
                </h3>
                <p className="text-[#374151]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="py-24 lg:py-32 px-6 lg:px-8 bg-[#1F2933] text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              Our Commitment to You
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                Expert Guidance
              </h3>
              <p className="text-white/70 text-lg leading-relaxed mb-6">
                Our team is passionate about skincare and dedicated to helping you find the perfect products for your unique needs. We&apos;re always here to answer questions, provide recommendations, and share our expertise.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center text-[#C6A56B] font-medium hover:translate-x-2 transition-transform duration-300"
              >
                Get in Touch
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                Quality Assurance
              </h3>
              <p className="text-white/70 text-lg leading-relaxed mb-6">
                Every product in our collection meets our rigorous standards for quality, safety, and efficacy. We continuously research and evaluate new products to ensure we&apos;re offering the best skincare solutions available.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center text-[#C6A56B] font-medium hover:translate-x-2 transition-transform duration-300"
              >
                Explore Products
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
