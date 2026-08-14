"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";

const products: { [key: string]: any } = {
  1: {
    name: "Vitamin C Serum",
    category: "Serums",
    benefit: "Brightening and radiance",
    skinType: "All skin types",
    image: "/product1.png",
    description: "A powerful vitamin C serum that brightens and evens skin tone while providing antioxidant protection against environmental stressors.",
    benefits: ["Brightens skin tone", "Reduces dark spots", "Antioxidant protection", "Boosts collagen"],
    ingredients: ["Vitamin C (15%)", "Hyaluronic Acid", "Vitamin E", "Ferulic Acid"],
    howToUse: "Apply 3-4 drops to clean skin morning and night. Follow with moisturizer and sunscreen during the day.",
    size: "30ml"
  },
  2: {
    name: "Hydrating Toner",
    category: "Toners",
    benefit: "Balanced, refreshed skin",
    skinType: "Normal to dry",
    image: "/product2.png",
    description: "A refreshing toner that hydrates and balances skin pH for a radiant, healthy complexion.",
    benefits: ["Hydrates deeply", "Balances pH", "Prepares skin", "Soothes irritation"],
    ingredients: ["Rose Water", "Witch Hazel", "Hyaluronic Acid", "Aloe Vera"],
    howToUse: "Apply to clean skin using a cotton pad after cleansing. Allow to absorb before applying serums.",
    size: "200ml"
  },
  3: {
    name: "Daily Moisturizer",
    category: "Moisturizers",
    benefit: "24-hour hydration",
    skinType: "All skin types",
    image: "/product3.png",
    description: "A lightweight moisturizer that provides all-day hydration without feeling greasy or heavy.",
    benefits: ["24-hour hydration", "Lightweight formula", "Non-comedogenic", "Absorbs quickly"],
    ingredients: ["Hyaluronic Acid", "Ceramides", "Squalane", "Niacinamide"],
    howToUse: "Apply to clean skin morning and night. Massage gently until fully absorbed.",
    size: "50ml"
  },
  4: {
    name: "Gentle Cleanser",
    category: "Cleansers",
    benefit: "Clean, soft skin",
    skinType: "Sensitive skin",
    image: "/product4.png",
    description: "A gentle cleanser that removes impurities without stripping natural oils, leaving skin soft and clean.",
    benefits: ["Gentle cleansing", "Maintains moisture", "Soothes skin", "Removes makeup"],
    ingredients: ["Aloe Vera", "Chamomile", "Glycerin", "Vitamin E"],
    howToUse: "Massage onto damp skin in circular motions. Rinse thoroughly with lukewarm water.",
    size: "150ml"
  },
  5: {
    name: "Sunscreen SPF 50",
    category: "Sun Protection",
    benefit: "UV protection",
    skinType: "All skin types",
    image: "/product1.png",
    description: "Broad-spectrum sunscreen with SPF 50 for complete protection against UVA and UVB rays.",
    benefits: ["SPF 50 protection", "Broad-spectrum", "Water-resistant", "Non-greasy"],
    ingredients: ["Zinc Oxide", "Titanium Dioxide", "Vitamin E", "Green Tea Extract"],
    howToUse: "Apply generously 15 minutes before sun exposure. Reapply every 2 hours or after swimming.",
    size: "50ml"
  },
  6: {
    name: "Night Repair Cream",
    category: "Treatments",
    benefit: "Overnight repair",
    skinType: "All skin types",
    image: "/product2.png",
    description: "A rich night cream that repairs and rejuvenates skin while you sleep for a radiant morning complexion.",
    benefits: ["Repairs overnight", "Reduces fine lines", "Deeply nourishes", "Improves elasticity"],
    ingredients: ["Retinol", "Peptides", "Squalane", "Vitamin E"],
    howToUse: "Apply to clean skin before bed. Use 2-3 times per week, gradually increasing frequency.",
    size: "30ml"
  },
  7: {
    name: "Lip Oil",
    category: "Body Care",
    benefit: "Hydrated lips",
    skinType: "All skin types",
    image: "/product3.png",
    description: "A nourishing lip oil that keeps lips hydrated and soft with a subtle shine.",
    benefits: ["Hydrates deeply", "Non-sticky", "Adds shine", "Protects lips"],
    ingredients: ["Coconut Oil", "Vitamin E", "Jojoba Oil", "Rose Extract"],
    howToUse: "Apply to lips as needed throughout the day. Perfect under lipstick or alone.",
    size: "10ml"
  },
  8: {
    name: "Eye Cream",
    category: "Treatments",
    benefit: "Brighter eyes",
    skinType: "All skin types",
    image: "/product4.png",
    description: "A targeted eye cream that reduces puffiness, dark circles, and fine lines around the delicate eye area.",
    benefits: ["Reduces puffiness", "Brightens dark circles", "Smooths fine lines", "Hydrates"],
    ingredients: ["Caffeine", "Vitamin C", "Peptides", "Hyaluronic Acid"],
    howToUse: "Apply a small amount around the eye area morning and night. Pat gently until absorbed.",
    size: "15ml"
  }
};

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products[params.id];

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF8F3]">
        <h1 className="text-2xl text-[#1F2933]">Product not found</h1>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAF8F3]">
      <Navbar />
      
      <div className="pt-32 px-6 lg:px-8 pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
              className="relative aspect-square bg-[#D8C3B5]/20 rounded-lg overflow-hidden"
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
              className="space-y-8"
            >
              <div>
                <Link
                  href="/products"
                  className="inline-flex items-center text-[#374151] hover:text-[#C6A56B] transition-colors mb-4"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Back to Products
                </Link>
                <span className="text-[#C6A56B] text-sm font-medium mb-2 block">{product.category}</span>
                <h1 className="text-4xl md:text-5xl font-bold text-[#1F2933] mb-2" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                  {product.name}
                </h1>
                <p className="text-[#C6A56B] font-medium text-lg">{product.benefit}</p>
              </div>

              <p className="text-lg text-[#374151] leading-relaxed">{product.description}</p>

              <div>
                <h3 className="text-xl font-bold text-[#1F2933] mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>Benefits</h3>
                <ul className="space-y-3">
                  {product.benefits.map((benefit: string, index: number) => (
                    <li key={index} className="flex items-start">
                      <svg className="w-5 h-5 text-[#C6A56B] mr-3 mt-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1F2933] mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>Key Ingredients</h3>
                <div className="flex flex-wrap gap-3">
                  {product.ingredients.map((ingredient: string, index: number) => (
                    <span key={index} className="px-4 py-2 bg-white rounded-full text-sm text-[#374151] border border-[#D8C3B5]/30">
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1F2933] mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>How to Use</h3>
                <p className="text-[#374151] leading-relaxed">{product.howToUse}</p>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-[#D8C3B5]/20">
                <div>
                  <p className="text-sm text-[#374151]">Size</p>
                  <p className="font-medium text-[#1F2933]">{product.size}</p>
                </div>
                <div>
                  <p className="text-sm text-[#374151]">Skin Type</p>
                  <p className="font-medium text-[#1F2933]">{product.skinType}</p>
                </div>
              </div>

              <Link
                href="#contact"
                className="block w-full text-center px-8 py-4 bg-[#1F2933] text-white rounded-full font-medium hover:bg-[#C6A56B] transition-all duration-300 btn-premium"
              >
                Visit Our Shop to Purchase
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}
