"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";

const articles: { [key: string]: any } = {
  1: {
    title: "How to Build a Simple Skincare Routine",
    category: "Education",
    date: "August 10, 2024",
    readTime: "5 min read",
    image: "/hero.png",
    content: `
      <p>Building a skincare routine doesn't have to be complicated. In fact, the most effective routines are often the simplest ones that you can stick to consistently.</p>
      
      <h3>The Basic Steps</h3>
      <p>Every good skincare routine should include these three fundamental steps:</p>
      <ul>
        <li><strong>Cleanse:</strong> Remove dirt, oil, and impurities from your skin</li>
        <li><strong>Moisturize:</strong> Hydrate and protect your skin barrier</li>
        <li><strong>Protect:</strong> Shield your skin from sun damage</li>
      </ul>
      
      <h3>Morning Routine</h3>
      <p>Start your day with a gentle cleanse to remove any oils that accumulated overnight. Follow with a lightweight moisturizer and always finish with SPF 30 or higher sunscreen.</p>
      
      <h3>Evening Routine</h3>
      <p>At night, cleanse thoroughly to remove makeup and pollutants. Apply any treatment products like serums, then finish with a nourishing moisturizer to work while you sleep.</p>
      
      <h3>Customizing for Your Skin Type</h3>
      <p>Understanding your skin type is crucial for selecting the right products. Dry skin needs more hydration, while oily skin benefits from lightweight, oil-free formulas. Sensitive skin requires gentle, fragrance-free products.</p>
      
      <h3>Consistency is Key</h3>
      <p>The most important aspect of any skincare routine is consistency. It takes time to see results, so stick with your routine for at least 4-6 weeks before making changes.</p>
    `
  },
  2: {
    title: "Understanding Your Skin Type",
    category: "Guide",
    date: "August 5, 2024",
    readTime: "4 min read",
    image: "/product1.png",
    content: `
      <p>Knowing your skin type is the foundation of effective skincare. Here's how to identify and care for each type.</p>
      
      <h3>Normal Skin</h3>
      <p>Normal skin is well-balanced – not too oily or dry. It has few imperfections and a smooth texture. Maintain this balance with gentle cleansers and regular moisturizing.</p>
      
      <h3>Dry Skin</h3>
      <p>Dry skin feels tight and may have flaky patches. It lacks oil and needs extra hydration. Look for products with hyaluronic acid, ceramides, and rich moisturizers.</p>
      
      <h3>Oily Skin</h3>
      <p>Oily skin produces excess sebum, leading to shine and potential breakouts. Use lightweight, oil-free products and don't skip moisturizer – even oily skin needs hydration.</p>
      
      <h3>Combination Skin</h3>
      <p>Combination skin has both oily and dry areas, typically an oily T-zone with dry cheeks. Balance your routine with products that address both concerns.</p>
      
      <h3>Sensitive Skin</h3>
      <p>Sensitive skin reacts easily to products and environmental factors. Stick to gentle, fragrance-free products and introduce new items gradually.</p>
      
      <h3>How to Determine Your Skin Type</h3>
      <p>Wash your face and wait 30 minutes without applying products. Observe how your skin feels – tight indicates dryness, oiliness suggests oily skin, and a balanced feel means normal skin.</p>
    `
  },
  3: {
    title: "Why Sunscreen Matters Every Day",
    category: "Protection",
    date: "July 28, 2024",
    readTime: "6 min read",
    image: "/product2.png",
    content: `
      <p>Sunscreen is the single most important skincare product you can use. Here's why daily sun protection is non-negotiable.</p>
      
      <h3>UV Damage is Cumulative</h3>
      <p>Every time you're exposed to UV rays without protection, damage accumulates. This leads to premature aging, hyperpigmentation, and increased skin cancer risk.</p>
      
      <h3>Indoor UV Exposure</h3>
      <p>UV rays penetrate windows, so you're not safe indoors. Clouds also don't block UV radiation effectively. Daily sunscreen use is essential regardless of weather or location.</p>
      
      <h3>Prevention vs Treatment</h3>
      <p>Preventing sun damage is far easier than treating it. Once damage occurs, reversing it is difficult and expensive. Prevention through daily sunscreen use is your best defense.</p>
      
      <h3>Choosing the Right Sunscreen</h3>
      <p>Look for broad-spectrum protection with SPF 30 or higher. Apply generously and reapply every 2 hours when outdoors. Don't forget easily missed areas like ears, neck, and hands.</p>
      
      <h3>Sunscreen and Anti-Aging</h3>
      <p>Studies show that regular sunscreen use can prevent up to 80% of visible signs of aging. It's the most effective anti-aging product available.</p>
    `
  },
  4: {
    title: "How to Layer Skincare Products",
    category: "Education",
    date: "July 20, 2024",
    readTime: "5 min read",
    image: "/product3.png",
    content: `
      <p>The order in which you apply skincare products matters. Here's the correct sequence for maximum effectiveness.</p>
      
      <h3>The General Rule</h3>
      <p>Apply products from thinnest to thickest consistency. This ensures each product can penetrate properly without being blocked by heavier formulas.</p>
      
      <h3>Step-by-Step Guide</h3>
      <ol>
        <li><strong>Cleanser:</strong> Start with a clean canvas</li>
        <li><strong>Toner:</strong> Balance pH and prep skin</li>
        <li><strong>Serums:</strong> Apply treatments while skin is damp</li>
        <li><strong>Eye Cream:</strong> Use before moisturizer</li>
        <li><strong>Moisturizer:</strong> Lock in hydration</li>
        <li><strong>Sunscreen:</strong> Always the last step in morning routine</li>
      </ol>
      
      <h3>Wait Times</h3>
      <p>Give each product 30-60 seconds to absorb before applying the next one. This prevents pilling and ensures proper absorption.</p>
      
      <h3>Active Ingredient Considerations</h3>
      <p>Some active ingredients like retinol and exfoliating acids should be used at different times. Never layer multiple actives without understanding their interactions.</p>
      
      <h3>Night vs Day</h3>
      <p>Your morning routine should focus on protection (sunscreen), while evening routines can include repair treatments like retinol and heavier moisturizers.</p>
    `
  },
  5: {
    title: "Common Skincare Mistakes to Avoid",
    category: "Tips",
    date: "July 15, 2024",
    readTime: "7 min read",
    image: "/product4.png",
    content: `
      <p>Even with the best products, simple mistakes can sabotage your skincare routine. Here are the most common errors and how to fix them.</p>
      
      <h3>Over-Exfoliating</h3>
      <p>More is not always better. Over-exfoliating can damage your skin barrier, leading to irritation and breakouts. Limit exfoliation to 1-2 times per week.</p>
      
      <h3>Skipping Sunscreen</h3>
      <p>The most common and damaging mistake. UV damage accumulates daily, leading to premature aging and increased skin cancer risk. Apply sunscreen every single day.</p>
      
      <h3>Using Too Many Products</h3>
      <p>Layering too many products can cause irritation and reduce effectiveness. Stick to a simple routine and introduce new products gradually.</p>
      
      <h3>Not Patch Testing</h3>
      <p>Always test new products on a small area before applying to your entire face. This helps identify potential reactions before they cause widespread irritation.</p>
      
      <h3>Ignoring Your Neck</h3>
      <p>Your neck shows age just as much as your face. Extend your skincare routine down to your neck and décolletage area.</p>
      
      <h3>Using Hot Water</h3>
      <p>Hot water strips natural oils and can damage your skin barrier. Use lukewarm water for cleansing and avoid long, hot showers.</p>
    `
  },
  6: {
    title: "The Benefits of Natural Ingredients",
    category: "Education",
    date: "July 10, 2024",
    readTime: "4 min read",
    image: "/hero.png",
    content: `
      <p>Natural ingredients have gained popularity in skincare for good reason. Here's why they can be beneficial for your skin.</p>
      
      <h3>Gentler on Skin</h3>
      <p>Natural ingredients tend to be gentler and less irritating than synthetic alternatives. They're often better suited for sensitive skin types.</p>
      
      <h3>Nutrient-Rich</h3>
      <p>Many natural ingredients are packed with vitamins, antioxidants, and minerals that nourish and protect the skin. Think vitamin C in citrus, vitamin E in oils, and antioxidants in green tea.</p>
      
      <h3>Sustainable</h3>
      <p>Natural ingredients are often more sustainable and environmentally friendly. They're biodegradable and typically produced with less environmental impact.</p>
      
      <h3>Popular Natural Ingredients</h3>
      <ul>
        <li><strong>Aloe Vera:</strong> Soothing and hydrating</li>
        <li><strong>Jojoba Oil:</strong> Mimics natural skin oils</li>
        <li><strong>Green Tea:</strong> Antioxidant protection</li>
        <li><strong>Honey:</strong> Antibacterial and moisturizing</li>
        <li><strong>Chamomile:</strong> Calming and anti-inflammatory</li>
      </ul>
      
      <h3>Quality Matters</h3>
      <p>Not all natural products are created equal. Look for high-quality, sustainably sourced ingredients from reputable brands.</p>
    `
  }
};

export default function ArticlePage({ params }: { params: { id: string } }) {
  const article = articles[params.id];

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF8F3]">
        <h1 className="text-2xl text-[#1F2933]">Article not found</h1>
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
            href="/journal"
            className="inline-flex items-center text-[#374151] hover:text-[#C6A56B] transition-colors mb-8"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Journal
          </Link>

          {/* Article Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
          >
            <span className="text-[#C6A56B] text-sm font-medium mb-2 block">{article.category}</span>
            <h1 className="text-4xl md:text-5xl font-bold text-[#1F2933] mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              {article.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-[#374151] mb-8">
              <span>{article.date}</span>
              <span>•</span>
              <span>{article.readTime}</span>
            </div>
          </motion.div>

          {/* Featured Image */}
          <div className="relative aspect-[16/9] bg-[#D8C3B5]/20 rounded-lg overflow-hidden mb-12 w-full">
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 100vw"
            />
          </div>

          {/* Article Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="prose prose-lg max-w-none"
          >
            <div 
              className="text-[#374151] leading-relaxed space-y-6"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </motion.div>

          {/* Related Articles */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="mt-16 pt-16 border-t border-[#D8C3B5]/20"
          >
            <h2 className="text-3xl font-bold text-[#1F2933] mb-8" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              More Articles
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {Object.values(articles)
                .filter(a => a.id !== parseInt(params.id))
                .slice(0, 2)
                .map((relatedArticle) => (
                  <Link
                    key={relatedArticle.id}
                    href={`/journal/${relatedArticle.id}`}
                    className="group"
                  >
                    <div className="bg-white rounded-lg p-6 hover:shadow-lg transition-shadow">
                      <span className="text-[#C6A56B] text-sm font-medium mb-2 block">{relatedArticle.category}</span>
                      <h3 className="text-lg font-bold text-[#1F2933] mb-2 group-hover:text-[#C6A56B] transition-colors" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                        {relatedArticle.title}
                      </h3>
                      <p className="text-[#374151] text-sm">{relatedArticle.date}</p>
                    </div>
                  </Link>
                ))}
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
