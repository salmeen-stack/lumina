"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { useState } from "react";

const products = [
  { 
    id: 1, 
    name: "Gentle Moisturizing Facial Cleanser", 
    benefit: "Cleanses while maintaining hydration and skin barrier", 
    price: "TSh 35,000", 
    image: "/cleanser.png",
    ingredients: "Niacinamide, 5D Ceramide, 5D Hyaluronic Acid"
  },
  { 
    id: 2, 
    name: "Rose Toner", 
    benefit: "Refreshes, hydrates and balances the skin", 
    price: "TSh 30,000", 
    image: "/rosetoner.png",
    ingredients: "Thilo Rose Water, Vitamin C, Aloe"
  },
  { 
    id: 3, 
    name: "Brightening Serum 377", 
    benefit: "Brightening, hydration and helps improve dark spots/uneven tone", 
    price: "TSh 55,000", 
    image: "/serum.png",
    ingredients: "Niacinamide 4%, Tranexamic Acid 2%, Hyaluronic Acid 1%"
  },
  { 
    id: 4, 
    name: "Ceramide Brightening Cream", 
    benefit: "Moisturizes, supports skin barrier and targets dull/uneven skin", 
    price: "TSh 45,000", 
    image: "/cream.png",
    ingredients: "Niacinamide, Tranexamic Acid, 5D Ceramide, Vitamin C"
  },
  { 
    id: 5, 
    name: "Aqua Hydrating Sunscreen SPF 50+", 
    benefit: "SPF 50+ PA++++ UV protection plus hydration", 
    price: "TSh 40,000", 
    image: "/sunscreen.png",
    ingredients: "Niacinamide, Hyaluronic Acid, Vitamin E"
  },
  { 
    id: 6, 
    name: "Lip Oil", 
    benefit: "Hydrating lip care", 
    price: "TSh 25,000", 
    image: "/rosetoner.png",
    ingredients: "Nourishing oils"
  },
];

export default function ShopPage() {
  const [cart, setCart] = useState<any[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: any) => {
    const existingItem = cart.find((item) => item.id === product.id);
    if (existingItem) {
      setCart(cart.map((item) => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId: number) => {
    setCart(cart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(cart.map((item) =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => {
      const price = parseInt(item.price.replace('TSh ', '').replace(',', ''));
      return total + (price * item.quantity);
    }, 0);
  };

  const sendOrderViaWhatsApp = () => {
    if (cart.length === 0) return;

    let message = "Hello Lumina Skin! I would like to order the following products:\n\n";
    
    cart.forEach((item) => {
      message += `• ${item.name}\n`;
      message += `  Price: ${item.price} x ${item.quantity}\n`;
      if (item.ingredients) {
        message += `  Ingredients: ${item.ingredients}\n`;
      }
      message += `\n`;
    });

    const total = getTotalPrice();
    message += `Total: TSh ${total.toLocaleString()}\n\n`;
    message += "Please confirm availability and delivery options. Thank you!";

    const whatsappNumber = "255794773344";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
  };
  return (
    <main className="min-h-screen bg-[#FAF8F3]">
      <Navbar />
      
      {/* Cart Button */}
      <button
        onClick={() => setIsCartOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-[#1F2933] text-white p-4 rounded-full shadow-lg hover:bg-[#C6A56B] transition-colors"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        {cart.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-[#C6A56B] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
            {cart.reduce((total, item) => total + item.quantity, 0)}
          </span>
        )}
      </button>

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsCartOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-2xl font-bold text-[#1F2933]" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                  Your Cart
                </h2>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="text-[#374151] hover:text-[#C6A56B]"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {cart.length === 0 ? (
                  <p className="text-center text-[#374151]">Your cart is empty</p>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center gap-4 bg-[#FAF8F3] rounded-lg p-4">
                        <div className="relative w-20 h-20 bg-[#D8C3B5]/20 rounded-lg overflow-hidden flex-shrink-0">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-[#1F2933]">{item.name}</h3>
                          <p className="text-[#C6A56B]">{item.price}</p>
                          {item.ingredients && (
                            <p className="text-xs text-[#374151] mt-1">{item.ingredients}</p>
                          )}
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 bg-[#1F2933] text-white rounded-full flex items-center justify-center hover:bg-[#C6A56B]"
                            >
                              -
                            </button>
                            <span className="w-8 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 bg-[#1F2933] text-white rounded-full flex items-center justify-center hover:bg-[#C6A56B]"
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-[#374151] hover:text-red-500"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="border-t p-6 space-y-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total:</span>
                    <span>TSh {getTotalPrice().toLocaleString()}</span>
                  </div>
                  <button
                    onClick={sendOrderViaWhatsApp}
                    className="w-full px-6 py-4 bg-[#25D366] text-white rounded-full font-medium hover:bg-[#128C7E] transition-colors flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                    </svg>
                    Order via WhatsApp
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.5, ease: [0.4, 0, 0.2, 1] }}
          className="absolute inset-0"
        >
          <Image
            src="/hero.png"
            alt="Our Shop"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
        <div className="absolute inset-0 bg-black/40"></div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1, ease: [0.4, 0, 0.2, 1] }}
          className="relative z-10 text-center px-6"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
            Visit Our Shop
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Experience the Lumina difference in person
          </p>
        </motion.div>
      </section>

      {/* Store Information */}
      <section className="py-24 lg:py-32 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1F2933] mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              Find Us
            </h2>
            <p className="text-lg text-[#374151] max-w-2xl mx-auto">
              Visit our physical store for personalized skincare recommendations and expert guidance
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 1, ease: [0.4, 0, 0.2, 1] }}
              className="space-y-8"
            >
              <div className="flex items-start">
                <div className="w-12 h-12 bg-[#D8C3B5]/20 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-6 h-6 text-[#C6A56B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#1F2933] mb-2" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                    Location
                  </h3>
                  <p className="text-[#374151] mb-4">
                    MWENGE PLAZA<br />
                    TRA Road<br />
                    Dar es Salaam, Tanzania
                  </p>
                  <a
                    href="https://www.google.com/maps/place/Lumina+skin/@-6.7690504,39.229435,18z/data=!4m14!1m7!3m6!1s0x185c4f0048b739af:0xbcbac8a31a88d5ff!2sLumina+skin!8m2!3d-6.7695352!4d39.2297569!16s%2Fg%2F11x6yp902z!3m5!1s0x185c4f0048b739af:0xbcbac8a31a88d5ff!8m2!3d-6.7695352!4d39.2297569!16s%2Fg%2F11x6yp902z?entry=ttu&g_ep=EgoyMDI2MDgxMS4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-[#C6A56B] font-medium hover:translate-x-2 transition-transform duration-300"
                  >
                    Get Directions
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-[#D8C3B5]/20 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-6 h-6 text-[#C6A56B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#1F2933] mb-2" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                    Opening Hours
                  </h3>
                  <p className="text-[#374151]">
                    Monday - Saturday: 9AM - 7PM<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-[#D8C3B5]/20 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-6 h-6 text-[#C6A56B]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#1F2933] mb-2" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                    WhatsApp Orders
                  </h3>
                  <p className="text-[#374151]">
                    Order via WhatsApp: 0794773344
                  </p>
                  <a
                    href="https://wa.me/255794773344"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 px-6 py-3 bg-[#25D366] text-white rounded-full font-medium hover:bg-[#128C7E] transition-colors"
                  >
                    Order on WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>

            <div className="relative aspect-square bg-[#D8C3B5]/20 rounded-lg overflow-hidden w-full">
              <Image
                src="/hero.png"
                alt="Our Shop Interior"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 lg:py-32 px-6 lg:px-8 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1F2933] mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              Available In-Store
            </h2>
            <p className="text-lg text-[#374151] max-w-2xl mx-auto">
              Browse our curated collection of premium skincare products
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-lg p-6 card-premium h-full">
                <div className="relative aspect-square bg-[#D8C3B5]/20 rounded-lg mb-6 overflow-hidden w-full">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover img-zoom"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <h3 className="text-xl font-bold text-[#1F2933] mb-2" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                  {product.name}
                </h3>
                <p className="text-[#C6A56B] font-medium mb-2">{product.benefit}</p>
                <p className="text-sm text-[#374151] mb-3">{product.ingredients}</p>
                <p className="text-[#1F2933] font-bold mb-4">{product.price}</p>
                <button
                  onClick={() => addToCart(product)}
                  className="w-full px-6 py-3 bg-[#1F2933] text-white rounded-full font-medium hover:bg-[#C6A56B] transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="text-center mt-12"
          >
            <Link
              href="/products"
              className="inline-block px-8 py-4 bg-[#1F2933] text-white rounded-full font-medium hover:bg-[#C6A56B] transition-all duration-300 btn-premium"
            >
              View All Products
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 lg:py-32 px-6 lg:px-8 bg-[#1F2933] text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              Our Services
            </h2>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              More than just products – we offer personalized skincare experiences
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Skin Consultation",
                description: "Get personalized skincare recommendations based on your skin type and concerns"
              },
              {
                title: "Product Demonstrations",
                description: "Try our products before you buy with complimentary in-store demonstrations"
              },
              {
                title: "Expert Advice",
                description: "Our knowledgeable staff is here to answer all your skincare questions"
              }
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 * index, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-8"
              >
                <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                  {service.title}
                </h3>
                <p className="text-white/70">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32 px-6 lg:px-8 bg-[#D8C3B5]/20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1F2933] mb-6" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
              Ready to Transform Your Skin?
            </h2>
            <p className="text-lg text-[#374151] mb-8">
              Visit our shop today or order via WhatsApp for convenient delivery
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/255794773344"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-[#25D366] text-white rounded-full font-medium hover:bg-[#128C7E] transition-colors"
              >
                Order on WhatsApp
              </a>
              <Link
                href="/contact"
                className="px-8 py-4 bg-[#1F2933] text-white rounded-full font-medium hover:bg-[#C6A56B] transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
