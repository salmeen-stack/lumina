"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { useState } from "react";
import { motion } from "framer-motion";

const products = [
  { 
    id: 1, 
    name: "Gentle Moisturizing Facial Cleanser", 
    category: "Cleansers", 
    benefit: "Cleanses while maintaining hydration and skin barrier", 
    skinType: "All skin types", 
    image: "/cleanser.png", 
    description: "A gentle cleanser with Niacinamide, 5D Ceramide, and 5D Hyaluronic Acid that removes dirt and excess oil while helping the skin retain moisture and supporting the skin barrier.",
    ingredients: "Niacinamide, 5D Ceramide, 5D Hyaluronic Acid"
  },
  { 
    id: 2, 
    name: "Rose Toner", 
    category: "Toners", 
    benefit: "Refreshes, hydrates and balances the skin", 
    skinType: "All skin types", 
    image: "/rosetoner.png", 
    description: "A hydrating toner with Thilo Rose Water, Vitamin C, and Aloe that refreshes, hydrates and balances the skin after cleansing.",
    ingredients: "Thilo Rose Water, Vitamin C, Aloe"
  },
  { 
    id: 3, 
    name: "Brightening Serum 377", 
    category: "Serums", 
    benefit: "Brightening, hydration and helps improve dark spots/uneven tone", 
    skinType: "All skin types", 
    image: "/serum.png", 
    description: "A powerful brightening serum with Niacinamide 4%, Tranexamic Acid 2%, and Hyaluronic Acid 1% that targets the appearance of uneven tone and dark spots while providing hydration.",
    ingredients: "Niacinamide 4%, Tranexamic Acid 2%, Hyaluronic Acid 1%"
  },
  { 
    id: 4, 
    name: "Ceramide Brightening Cream", 
    category: "Moisturizers", 
    benefit: "Moisturizes, supports skin barrier and targets dull/uneven skin", 
    skinType: "All skin types", 
    image: "/cream.png", 
    description: "A moisturizing cream with Niacinamide, Tranexamic Acid, 5D Ceramide, and Vitamin C that supports the skin barrier while targeting dullness and uneven-looking skin.",
    ingredients: "Niacinamide, Tranexamic Acid, 5D Ceramide, Vitamin C"
  },
  { 
    id: 5, 
    name: "Aqua Hydrating Sunscreen SPF 50+", 
    category: "Sun Protection", 
    benefit: "SPF 50+ PA++++ UV protection plus hydration", 
    skinType: "All skin types", 
    image: "/sunscreen.png", 
    description: "Broad-spectrum sunscreen with SPF 50+ PA++++ protection with Niacinamide, Hyaluronic Acid, and Vitamin E for UV protection plus hydration.",
    ingredients: "Niacinamide, Hyaluronic Acid, Vitamin E"
  },
  { 
    id: 6, 
    name: "Lip Oil", 
    category: "Treatments", 
    benefit: "Hydrating lip care", 
    skinType: "All skin types", 
    image: "/rosetoner.png", 
    description: "A nourishing lip oil with hydrating ingredients that keeps lips soft and moisturized.",
    ingredients: "Nourishing oils"
  },
];

const categories = ["All", "Cleansers", "Toners", "Serums", "Moisturizers", "Sun Protection", "Treatments"];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = selectedCategory === "All" 
    ? products 
    : products.filter(product => product.category === selectedCategory);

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
              Our Products
            </h1>
            <p className="text-xl text-[#374151] max-w-2xl">
              Discover our complete collection of thoughtfully selected skincare products
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 px-6 lg:px-8 border-b border-[#D8C3B5]/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-[#1F2933] text-white"
                    : "bg-white text-[#1F2933] hover:bg-[#D8C3B5]/20"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <Link href={`/products/${product.id}`} key={product.id}>
                <div className="bg-white rounded-lg p-8 card-premium h-full">
                  <div className="relative aspect-square bg-[#D8C3B5]/20 rounded-lg mb-6 overflow-hidden w-full">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover img-zoom"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <span className="text-[#C6A56B] text-sm font-medium mb-2 block">{product.category}</span>
                  <h3 className="text-2xl font-bold text-[#1F2933] mb-2" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                    {product.name}
                  </h3>
                  <p className="text-[#C6A56B] font-medium mb-4">{product.benefit}</p>
                  <p className="text-[#374151] text-sm mb-4">{product.description}</p>
                  <p className="text-[#374151] text-sm">Perfect for {product.skinType}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
