"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";

const articles = [
  {
    id: 1,
    title: "How to Build a Simple Skincare Routine",
    category: "Education",
    excerpt: "Learn the essential steps to create an effective skincare routine that works for your lifestyle and skin type.",
    date: "August 10, 2024",
    readTime: "5 min read",
    image: "/hero.png"
  },
  {
    id: 2,
    title: "Understanding Your Skin Type",
    category: "Guide",
    excerpt: "Discover the different skin types and how to identify which one you have for better product selection.",
    date: "August 5, 2024",
    readTime: "4 min read",
    image: "/product1.png"
  },
  {
    id: 3,
    title: "Why Sunscreen Matters Every Day",
    category: "Protection",
    excerpt: "Understand the importance of daily sun protection and how it prevents premature aging and damage.",
    date: "July 28, 2024",
    readTime: "6 min read",
    image: "/product2.png"
  },
  {
    id: 4,
    title: "How to Layer Skincare Products",
    category: "Education",
    excerpt: "Master the art of layering skincare products for maximum absorption and effectiveness.",
    date: "July 20, 2024",
    readTime: "5 min read",
    image: "/product3.png"
  },
  {
    id: 5,
    title: "Common Skincare Mistakes to Avoid",
    category: "Tips",
    excerpt: "Learn about the most common skincare mistakes and how to fix them for better results.",
    date: "July 15, 2024",
    readTime: "7 min read",
    image: "/product4.png"
  },
  {
    id: 6,
    title: "The Benefits of Natural Ingredients",
    category: "Education",
    excerpt: "Explore why natural ingredients can be beneficial for your skin and which ones to look for.",
    date: "July 10, 2024",
    readTime: "4 min read",
    image: "/hero.png"
  }
];

const categories = ["All", "Education", "Guide", "Tips", "Protection"];

export default function JournalPage() {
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
              The Skin Journal
            </h1>
            <p className="text-xl text-[#374151] max-w-2xl">
              Expert insights, tips, and education for your skincare journey
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-8 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center bg-white rounded-lg p-8">
            <div className="relative aspect-[4/3] bg-[#D8C3B5]/20 rounded-lg overflow-hidden w-full">
              <Image
                src={articles[0].image}
                alt={articles[0].title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="space-y-4">
              <span className="text-[#C6A56B] text-sm font-medium">{articles[0].category}</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1F2933]" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                {articles[0].title}
              </h2>
              <p className="text-[#374151]">{articles[0].excerpt}</p>
              <div className="flex items-center gap-4 text-sm text-[#374151]">
                <span>{articles[0].date}</span>
                <span>•</span>
                <span>{articles[0].readTime}</span>
              </div>
              <Link
                href={`/journal/${articles[0].id}`}
                className="inline-flex items-center text-[#C6A56B] font-medium hover:translate-x-2 transition-transform duration-300"
              >
                Read Article
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Article Grid */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.slice(1).map((article) => (
              <Link href={`/journal/${article.id}`} key={article.id}>
                <div className="bg-white rounded-lg p-6 card-premium h-full">
                  <div className="relative aspect-[4/3] bg-[#D8C3B5]/20 rounded-lg mb-6 overflow-hidden w-full">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover img-zoom"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <span className="text-[#C6A56B] text-sm font-medium mb-2 block">{article.category}</span>
                  <h3 className="text-xl font-bold text-[#1F2933] mb-2" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                    {article.title}
                  </h3>
                  <p className="text-[#374151] text-sm mb-4">{article.excerpt}</p>
                  <div className="flex items-center gap-4 text-xs text-[#374151]">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
