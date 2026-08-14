"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { useState } from "react";

const skinTypes = [
  {
    name: "Normal Skin",
    description: "Well-balanced skin with few imperfections",
    characteristics: ["Few blemishes", "Not too oily or dry", "Small pores", "Smooth texture"],
    routine: ["Gentle cleanser", "Light moisturizer", "Sunscreen"],
    image: "/cleanser.png"
  },
  {
    name: "Dry Skin",
    description: "Skin that feels tight and rough",
    characteristics: ["Tight feeling", "Flaky patches", "Dull appearance", "Fine lines visible"],
    routine: ["Hydrating cleanser", "Hydrating toner", "Rich moisturizer", "Face oil"],
    image: "/cream.png"
  },
  {
    name: "Oily Skin",
    description: "Skin that produces excess oil",
    characteristics: ["Shiny appearance", "Enlarged pores", "Prone to breakouts", "Blackheads"],
    routine: ["Foaming cleanser", "Balancing toner", "Lightweight moisturizer", "Serum"],
    image: "/serum.png"
  },
  {
    name: "Combination Skin",
    description: "Mix of oily and dry areas",
    characteristics: ["Oily T-zone", "Dry cheeks", "Varied pore size", "Occasional breakouts"],
    routine: ["Balancing cleanser", "Exfoliating toner", "Light moisturizer", "Targeted treatments"],
    image: "/cleanser.png"
  },
  {
    name: "Sensitive Skin",
    description: "Skin that reacts easily to products",
    characteristics: ["Redness", "Stinging or burning", "Dry patches", "Reacts to fragrances"],
    routine: ["Ultra-gentle cleanser", "Soothing toner", "Fragrance-free moisturizer", "Calming serum"],
    image: "/cleanser.png"
  }
];

const concerns = [
  { name: "Acne", description: "Breakouts and blemishes", solution: "Salicylic acid, benzoyl peroxide, gentle cleansing" },
  { name: "Dark Spots", description: "Hyperpigmentation", solution: "Vitamin C, niacinamide, sun protection" },
  { name: "Fine Lines", description: "Early signs of aging", solution: "Retinol, peptides, hydration" },
  { name: "Dryness", description: "Lack of moisture", solution: "Hyaluronic acid, ceramides, rich moisturizers" },
  { name: "Dullness", description: "Lack of radiance", solution: "Exfoliation, vitamin C, proper hydration" },
  { name: "Sensitivity", description: "Reactive skin", solution: "Gentle products, soothing ingredients, patch testing" }
];

export default function SkinGuidePage() {
  const [selectedType, setSelectedType] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-[#FAF8F3]">
      <Navbar />
      
      {/* Header */}
      <section className="pt-32 pb-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#1F2933] mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              Skin Guide
            </h1>
            <p className="text-xl text-[#374151] max-w-2xl">
              Understanding your skin is the first step to a radiant complexion
            </p>
          </motion.div>
        </div>
      </section>

      {/* Skin Types Section */}
      <section className="py-16 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1F2933] mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              Know Your Skin Type
            </h2>
            <p className="text-lg text-[#374151] max-w-2xl mx-auto">
              Select your skin type to discover your perfect routine
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skinTypes.map((type, index) => {
              const typeKey = type.name.toLowerCase().split(' ')[0];
              return (
                <Link
                  key={type.name}
                  href={`/skin-guide/${typeKey}`}
                  className={`bg-[#FAF8F3] rounded-lg p-6 cursor-pointer transition-all duration-300 ${
                    selectedType === index ? 'ring-2 ring-[#C6A56B]' : 'hover:shadow-lg'
                  }`}
                >
                  <h3 className="text-2xl font-bold text-[#1F2933] mb-2" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                    {type.name}
                  </h3>
                  <p className="text-[#374151] mb-4">{type.description}</p>
                  <div className="flex items-center text-[#C6A56B]">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    Learn more
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Selected Skin Type Details */}
      {selectedType !== null && (
        <section className="py-16 px-6 lg:px-8 bg-[#FAF8F3]">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative aspect-square bg-[#D8C3B5]/20 rounded-lg overflow-hidden w-full">
                <Image
                  src={skinTypes[selectedType].image}
                  alt={skinTypes[selectedType].name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="space-y-6">
                <h3 className="text-4xl font-bold text-[#1F2933]" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                  {skinTypes[selectedType].name}
                </h3>
                <p className="text-lg text-[#374151]">{skinTypes[selectedType].description}</p>
                
                <div>
                  <h4 className="text-xl font-bold text-[#1F2933] mb-3">Characteristics</h4>
                  <ul className="space-y-2">
                    {skinTypes[selectedType].characteristics.map((char, i) => (
                      <li key={i} className="flex items-center text-[#374151]">
                        <svg className="w-5 h-5 text-[#C6A56B] mr-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {char}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xl font-bold text-[#1F2933] mb-3">Recommended Routine</h4>
                  <div className="flex flex-wrap gap-2">
                    {skinTypes[selectedType].routine.map((step, i) => (
                      <span key={i} className="px-4 py-2 bg-white rounded-full text-sm text-[#374151] border border-[#D8C3B5]/30">
                        {step}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href="/products"
                  className="inline-block px-8 py-4 bg-[#1F2933] text-white rounded-full font-medium hover:bg-[#C6A56B] transition-all duration-300 btn-premium"
                >
                  Shop for Your Skin Type
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Skin Concerns Section */}
      <section className="py-16 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1F2933] mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              Address Your Concerns
            </h2>
            <p className="text-lg text-[#374151] max-w-2xl mx-auto">
              Targeted solutions for common skin concerns
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {concerns.map((concern) => (
              <div
                key={concern.name}
                className="bg-[#FAF8F3] rounded-lg p-6 hover:shadow-lg transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-[#1F2933] mb-2" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                  {concern.name}
                </h3>
                <p className="text-[#374151] text-sm mb-4">{concern.description}</p>
                <p className="text-[#C6A56B] text-sm font-medium">{concern.solution}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Routine Building Tips */}
      <section className="py-16 px-6 lg:px-8 bg-[#1F2933] text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              Building Your Routine
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Cleanse", description: "Start with a gentle cleanser to remove impurities" },
              { step: "2", title: "Tone", description: "Balance your skin's pH with a toner" },
              { step: "3", title: "Treat", description: "Apply serums targeting specific concerns" },
              { step: "4", title: "Moisturize", description: "Lock in hydration with a moisturizer" }
            ].map((item) => (
              <div key={item.step}>
                <div className="text-6xl font-bold text-[#C6A56B] mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-white/70">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
