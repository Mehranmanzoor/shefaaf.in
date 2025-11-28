import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../lib/api";
import { ShoppingCart, ArrowRight, Star, TrendingUp, Package, Shield, Truck, Heart } from "lucide-react";

type Product = {
  productId: string;
  name: string;
  description?: string;
  price: number;
  imageUrl?: string;
  category?: string;
  weight?: string;
};

const HomePage: React.FC = () => {
  const [featured, setFeatured] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadFeatured = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await api.get("/v1/Product/All");
      const allProducts: Product[] = res.data.products || [];

      // Select max 8 products for better grid
      const selected = allProducts.slice(0, 8);
      setFeatured(selected);
    } catch (err) {
      setError("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFeatured();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFFBF5] to-[#FFF9F0]">
      {/* HERO BANNER */}
      <section className="max-w-7xl mx-auto px-4 pt-12 pb-16 grid md:grid-cols-2 gap-12 items-center">
        {/* Left content */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#F3E3C4] to-[#FFE5C4] text-xs font-semibold text-[#7A4A1E] shadow-sm">
            <TrendingUp size={14} />
            <span>Premium Kashmiri Spices &amp; Foods</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A4E32] leading-tight">
            Elevate every dish with
            <span className="block text-[#B03030] mt-2"> Shefaaf</span>
            <span className="text-3xl md:text-4xl font-medium text-[#5D533F]">
              {" "}purity and taste
            </span>
          </h1>

          <p className="text-base md:text-lg text-[#5D533F] leading-relaxed max-w-xl">
            Handpicked spices, dry fruits, dates, saffron and shilajit from the heart of Kashmir. 
            Crafted with care, packed with authenticity.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              to="/products"
              className="group px-7 py-3 rounded-full bg-gradient-to-r from-[#1A4E32] to-[#2A5E42] text-white text-base font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center gap-2"
            >
              Shop Now
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/products"
              className="px-6 py-3 rounded-full border-2 border-[#1A4E32] text-[#1A4E32] text-base font-semibold hover:bg-[#1A4E32] hover:text-white transition-all duration-300"
            >
              View All Products
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/60 backdrop-blur-sm border border-[#F0DFC2]">
              <div className="p-2 rounded-lg bg-[#1A4E32]/10">
                <Shield size={20} className="text-[#1A4E32]" />
              </div>
              <span className="text-sm font-medium text-[#3A2B1A]">100% Genuine</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/60 backdrop-blur-sm border border-[#F0DFC2]">
              <div className="p-2 rounded-lg bg-[#B03030]/10">
                <Truck size={20} className="text-[#B03030]" />
              </div>
              <span className="text-sm font-medium text-[#3A2B1A]">Fast Delivery</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/60 backdrop-blur-sm border border-[#F0DFC2]">
              <div className="p-2 rounded-lg bg-[#7A4A1E]/10">
                <Package size={20} className="text-[#7A4A1E]" />
              </div>
              <span className="text-sm font-medium text-[#3A2B1A]">Trusted Quality</span>
            </div>
          </div>
        </div>

        {/* Right visual banner */}
        <div className="relative">
          <div className="rounded-3xl bg-gradient-to-br from-[#FFE5C4] via-[#FFF4DD] to-[#F8D9B0] p-8 shadow-2xl border-2 border-[#F0DFC2] hover:shadow-3xl transition-shadow duration-300">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-xs font-bold text-[#B03030] uppercase tracking-wider mb-1">
                  Shefaaf Signature
                </p>
                <h2 className="text-2xl md:text-3xl font-bold text-[#1A4E32]">
                  Taste of Authentic Kashmir
                </h2>
              </div>
              <div className="px-4 py-2 rounded-full bg-white shadow-md text-xs font-semibold text-[#7A4A1E] border-2 border-[#E5CDA6]">
                100% Pure
              </div>
            </div>

            {/* Mini product cards inside banner */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="rounded-2xl bg-white shadow-lg border border-[#F0DFC2] p-4 hover:scale-105 transition-transform duration-300">
                <div className="mb-2">
                  <p className="text-xs font-bold text-[#B03030] uppercase mb-1">
                    Spices
                  </p>
                  <p className="text-base font-bold text-[#1A4E32]">
                    Everyday Masala
                  </p>
                </div>
                <p className="text-xs text-[#7A4A1E] mb-3">
                  Red chilli, haldi, dhaniya
                </p>
                <p className="text-lg font-extrabold text-[#B03030]">₹399</p>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-[#1A4E32] to-[#2A5E42] text-white shadow-lg p-4 hover:scale-105 transition-transform duration-300">
                <div className="mb-2">
                  <p className="text-xs font-bold text-[#F9D9B3] uppercase mb-1">
                    Dry Fruits
                  </p>
                  <p className="text-base font-bold">
                    Royal Dry Fruit Mix
                  </p>
                </div>
                <p className="text-xs text-[#F3E6D1] mb-3">
                  Almonds, cashew, raisins
                </p>
                <p className="text-lg font-extrabold">₹549</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white shadow-lg border border-[#F0DFC2] p-4 hover:scale-105 transition-transform duration-300">
                <p className="text-xs font-bold text-[#B03030] uppercase mb-1">
                  Saffron
                </p>
                <p className="text-sm font-bold text-[#1A4E32]">
                  Kashmiri Kesar
                </p>
                <p className="text-xs text-[#7A4A1E] mt-1">
                  Premium threads
                </p>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-[#FFF3E0] to-[#FFE5C4] shadow-lg border border-[#F0DFC2] p-4 hover:scale-105 transition-transform duration-300">
                <p className="text-xs font-bold text-[#B03030] uppercase mb-1">
                  Shilajit
                </p>
                <p className="text-sm font-bold text-[#1A4E32]">
                  Himalayan Resin
                </p>
                <p className="text-xs text-[#7A4A1E] mt-1">
                  Pure strength
                </p>
              </div>
            </div>
          </div>

          {/* Floating tag with animation */}
          <div className="absolute -bottom-5 left-8 bg-white rounded-full shadow-xl border-2 border-[#F0DFC2] px-5 py-3 text-sm font-semibold text-[#7A4A1E] animate-bounce">
            Crafted with love in Kashmir 💚
          </div>
        </div>
      </section>

      {/* CATEGORY STRIP */}
      <section className="bg-gradient-to-r from-[#FFF3E0] via-[#FFF9F0] to-[#FFF3E0] border-y-2 border-[#F0DFC2] py-6 mt-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap gap-3 md:gap-4 justify-center">
          {[
            "Whole Spices",
            "Powder Spices",
            "Dry Fruits",
            "Dates",
            "Pulses",
            "Shilajit",
            "Saffron",
          ].map((category) => (
            <button
              key={category}
              className="px-5 py-2.5 rounded-full bg-white border-2 border-[#F0DFC2] text-sm font-semibold text-[#3A2B1A] hover:bg-[#1A4E32] hover:text-white hover:border-[#1A4E32] hover:scale-105 transition-all duration-300 shadow-sm"
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS – AMAZON/FLIPKART STYLE */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1A4E32]">
              Featured Products
            </h2>
            <p className="text-sm text-[#6B6B6B] mt-1">
              Best deals on authentic Kashmiri products
            </p>
          </div>
          <Link
            to="/products"
            className="hidden md:flex items-center gap-1 text-[#1A4E32] font-semibold hover:text-[#2A5E42] transition-colors group"
          >
            See all
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div
                key={i}
                className="bg-white border border-[#E5E5E5] rounded-lg p-3 animate-pulse"
              >
                <div className="w-full aspect-square bg-[#F5F5F5] rounded-md mb-3"></div>
                <div className="h-3 bg-[#F5F5F5] rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-[#F5F5F5] rounded w-1/2 mb-2"></div>
                <div className="h-4 bg-[#F5F5F5] rounded w-1/3"></div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-12 bg-white rounded-lg border border-[#E5E5E5]">
            <p className="text-sm text-red-600 font-medium mb-3">{error}</p>
            <button
              onClick={loadFeatured}
              className="px-5 py-2 rounded-md bg-[#1A4E32] text-white text-sm font-medium hover:bg-[#2A5E42] transition-colors"
            >
              Retry
            </button>
          </div>
        ) : featured.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg border border-dashed border-[#E5E5E5]">
            <Package size={40} className="mx-auto text-[#B03030] mb-3" />
            <p className="text-sm text-[#6B6B6B]">No products available</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {featured.map((item) => (
              <Link
                key={item.productId}
                to={`/products/${item.productId}`}
                className="group bg-white border border-[#E5E5E5] rounded-lg overflow-hidden hover:shadow-lg hover:border-[#1A4E32] transition-all duration-300"
              >
                {/* Compact Image Section */}
                <div className="relative w-full aspect-square bg-gradient-to-br from-[#FAFAFA] to-[#F5F5F5] overflow-hidden">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                      onError={(e) => {
                        const img = e.target as HTMLImageElement;
                        img.style.display = "none";
                        const parent = img.parentElement;
                        if (parent) {
                          const placeholder = document.createElement("div");
                          placeholder.className = "w-full h-full flex items-center justify-center";
                          placeholder.innerHTML = `
                            <div class="text-center p-4">
                              <svg class="w-16 h-16 mx-auto text-[#D0D0D0] mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
                              </svg>
                              <p class="text-xs text-[#999] font-medium">No Image</p>
                            </div>
                          `;
                          parent.appendChild(placeholder);
                        }
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center p-4">
                        <Package size={48} className="mx-auto text-[#D0D0D0] mb-2" />
                        <p className="text-xs text-[#999] font-medium">Product Image</p>
                      </div>
                    </div>
                  )}

                  {/* Wishlist Icon - Top Right */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      // Add to wishlist logic
                    }}
                    className="absolute top-2 right-2 p-1.5 bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:bg-white hover:scale-110 transition-all"
                  >
                    <Heart size={16} className="text-[#666] hover:text-[#B03030] hover:fill-[#B03030] transition-colors" />
                  </button>

                  {/* Discount Badge - Top Left (if applicable) */}
                  {item.category && (
                    <div className="absolute top-2 left-2 px-2 py-1 bg-[#1A4E32] text-white text-[10px] font-bold rounded">
                      {item.category}
                    </div>
                  )}
                </div>

                {/* Compact Product Info - Amazon/Flipkart Style */}
                <div className="p-3 space-y-2">
                  {/* Product Name - 2 lines max */}
                  <h3 className="text-sm font-medium text-[#333] line-clamp-2 leading-snug group-hover:text-[#1A4E32] transition-colors">
                    {item.name}
                  </h3>

                  {/* Rating Section */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 px-1.5 py-0.5 bg-[#1A4E32] rounded text-white text-xs font-semibold">
                      <span>4.8</span>
                      <Star size={10} fill="white" />
                    </div>
                    <span className="text-xs text-[#878787]">(2.3k)</span>
                  </div>

                  {/* Price Section */}
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold text-[#212121]">
                      ₹{item.price}
                    </span>
                    {/* Optional: Original price with strikethrough */}
                    {/* <span className="text-xs text-[#878787] line-through">₹{item.price + 100}</span> */}
                  </div>

                  {/* Weight/Pack Info */}
                  {item.weight && (
                    <p className="text-xs text-[#878787]">{item.weight}</p>
                  )}

                  {/* Quick Add to Cart Button */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      // Add to cart logic
                    }}
                    className="w-full mt-2 py-2 px-3 bg-[#1A4E32] text-white text-xs font-semibold rounded hover:bg-[#2A5E42] transition-colors flex items-center justify-center gap-1.5"
                  >
                    <ShoppingCart size={14} />
                    Add to Cart
                  </button>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* View All Products - Mobile */}
        {!loading && !error && featured.length > 0 && (
          <div className="mt-6 text-center">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-white border-2 border-[#1A4E32] text-[#1A4E32] rounded-lg font-semibold hover:bg-[#1A4E32] hover:text-white transition-all group"
            >
              View All Products
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;
