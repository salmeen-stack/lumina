"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";

const skinTypes: { [key: string]: any } = {
  "normal": {
    name: "Normal Skin",
    description: "Well-balanced skin with few imperfections",
    characteristics: ["Few blemishes", "Not too oily or dry", "Small pores", "Smooth texture"],
    routine: ["Gentle cleanser", "Light moisturizer", "Sunscreen"],
    tips: [
      "Maintain your current routine to keep your skin balanced",
      "Use gentle products that won't disrupt your skin's natural equilibrium",
      "Stay hydrated and eat a balanced diet for optimal skin health",
      "Protect your skin from sun damage with daily SPF"
    ],
    products: ["Gentle Moisturizing Facial Cleanser", "Ceramide Brightening Cream", "Aqua Hydrating Sunscreen SPF 50+"],
    image: "/cleanser.png"
  },
  "dry": {
    name: "Dry Skin",
    description: "Skin that feels tight and rough",
    characteristics: ["Tight feeling", "Flaky patches", "Dull appearance", "Fine lines visible"],
    routine: ["Hydrating cleanser", "Hydrating toner", "Rich moisturizer", "Face oil"],
    tips: [
      "Use lukewarm water instead of hot water when cleansing",
      "Apply moisturizer to damp skin to lock in hydration",
      "Look for products with hyaluronic acid and ceramides",
      "Use a humidifier in dry environments"
    ],
    products: ["Rose Toner", "Ceramide Brightening Cream", "Lip Oil"],
    image: "/cream.png"
  },
  "oily": {
    name: "Oily Skin",
    description: "Skin that produces excess oil",
    characteristics: ["Shiny appearance", "Enlarged pores", "Prone to breakouts", "Blackheads"],
    routine: ["Foaming cleanser", "Balancing toner", "Lightweight moisturizer", "Serum"],
    tips: [
      "Don't skip moisturizer – even oily skin needs hydration",
      "Use oil-free, non-comedogenic products",
      "Avoid over-washing which can stimulate more oil production",
      "Use blotting papers throughout the day to manage shine"
    ],
    products: ["Gentle Moisturizing Facial Cleanser", "Rose Toner", "Brightening Serum 377"],
    image: "/serum.png"
  },
  "combination": {
    name: "Combination Skin",
    description: "Mix of oily and dry areas",
    characteristics: ["Oily T-zone", "Dry cheeks", "Varied pore size", "Occasional breakouts"],
    routine: ["Balancing cleanser", "Exfoliating toner", "Light moisturizer", "Targeted treatments"],
    tips: [
      "Use different products for different areas of your face",
      "Focus on balancing your skin rather than treating it as two separate types",
      "Consider multi-masking to address different concerns simultaneously",
      "Use lightweight products that won't clog pores"
    ],
    products: ["Gentle Moisturizing Facial Cleanser", "Brightening Serum 377", "Ceramide Brightening Cream"],
    image: "/cleanser.png"
  },
  "sensitive": {
    name: "Sensitive Skin",
    description: "Skin that reacts easily to products",
    characteristics: ["Redness", "Stinging or burning", "Dry patches", "Reacts to fragrances"],
    routine: ["Ultra-gentle cleanser", "Soothing toner", "Fragrance-free moisturizer", "Calming serum"],
    tips: [
      "Always patch test new products before full application",
      "Avoid products with fragrances, alcohol, and harsh exfoliants",
      "Introduce new products one at a time",
      "Look for products labeled as hypoallergenic and for sensitive skin"
    ],
    products: ["Gentle Moisturizing Facial Cleanser", "Rose Toner", "Ceramide Brightening Cream"],
    image: "/cleanser.png"
  }
};

export default function SkinTypePage({ params }: { params: { type: string } }) {
  const skinType = skinTypes[params.type];

  if (!skinType) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF8F3]">
        <h1 className="text-2xl text-[#1F2933]">Skin type not found</h1>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAF8F3]">
      <Navbar />
      
      <div className="pt-32 px-6 lg:px-8 pb-16">
        <div className="max-w-4xl mx-auto">
          {/* Back Link */}
          <Link
            href="/skin-guide"
            className="inline-flex items-center text-[#374151] hover:text-[#C6A56B] transition-colors mb-8"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Skin Guide
          </Link>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-[#1F2933] mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              {skinType.name}
            </h1>
            <p className="text-xl text-[#374151] mb-8">{skinType.description}</p>
          </motion.div>

          {/* Image */}
          <div className="relative aspect-[16/9] bg-[#D8C3B5]/20 rounded-lg overflow-hidden mb-12 w-full">
            <Image
              src={skinType.image}
              alt={skinType.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 100vw"
            />
          </div>

          {/* Characteristics */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="bg-white rounded-lg p-8 mb-8"
          >
            <h2 className="text-3xl font-bold text-[#1F2933] mb-6" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              Characteristics
            </h2>
            <ul className="grid md:grid-cols-2 gap-4">
              {skinType.characteristics.map((char: string, index: number) => (
                <li key={index} className="flex items-start">
                  <svg className="w-5 h-5 text-[#C6A56B] mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-[#374151]">{char}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Routine */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="bg-white rounded-lg p-8 mb-8"
          >
            <h2 className="text-3xl font-bold text-[#1F2933] mb-6" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              Recommended Routine
            </h2>
            <div className="space-y-4">
              {skinType.routine.map((step: string, index: number) => (
                <div key={index} className="flex items-start">
                  <div className="w-8 h-8 bg-[#C6A56B] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-white font-bold">{index + 1}</span>
                  </div>
                  <span className="text-[#374151]">{step}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Tips */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="bg-[#1F2933] text-white rounded-lg p-8 mb-8"
          >
            <h2 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              Expert Tips
            </h2>
            <ul className="space-y-4">
              {skinType.tips.map((tip: string, index: number) => (
                <li key={index} className="flex items-start">
                  <svg className="w-5 h-5 text-[#C6A56B] mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707M2.343 17.657l.707.707M6.636 20.364l.707-.707" />
                  </svg>
                  <span className="text-white/90">{tip}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Recommended Products */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1, ease: [0.4, 0, 0.2, 1] }}
          >
            <h2 className="text-3xl font-bold text-[#1F2933] mb-6" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              Recommended Products
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {skinType.products.map((product: string, index: number) => (
                <Link
                  key={index}
                  href="/products"
                  className="bg-white rounded-lg p-6 hover:shadow-lg transition-shadow group"
                >
                  <div className="relative aspect-square bg-[#D8C3B5]/20 rounded-lg mb-4 overflow-hidden w-full">
                    <Image
                      src={`/product${(index % 4) + 1}.png`}
                      alt={product}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-[#1F2933] mb-2" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                    {product}
                  </h3>
                  <p className="text-[#C6A56B] text-sm">View Details →</p>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="mt-12 text-center"
          >
            <Link
              href="/products"
              className="inline-block px-8 py-4 bg-[#1F2933] text-white rounded-full font-medium hover:bg-[#C6A56B] transition-all duration-300 btn-premium"
            >
              Shop for {skinType.name}
            </Link>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
