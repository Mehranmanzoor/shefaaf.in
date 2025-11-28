import React, { useEffect, useState } from "react";
import { Search, SlidersHorizontal, Package } from "lucide-react";
import ProductCard from "./ProductCard";


interface Product {
  productId: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  description?: string;
  weight?: string;
}

const ProductsPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const BASE_URL = "http://localhost:5099/v1/Product";

  const categories = [
    "All",
    "Spices",
    "PowderSpices",
    "DryFruits",
    "Dates",
    "Pulses",
    "Shilajit",
    "Saffron"
  ];

  const fetchProducts = async (endpoint: string) => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(endpoint);
      
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      
      const data = await res.json();

      if (data.success === false) {
        setError(data.message || "Failed to load products");
        setProducts([]);
        return;
      }

      setProducts(data.products || []);
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Unable to connect to server. Please check if the backend is running.");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(`${BASE_URL}/All`);
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim() === "") {
      fetchProducts(`${BASE_URL}/All`);
      return;
    }

    fetchProducts(`${BASE_URL}/Search?q=${encodeURIComponent(search)}`);
  };

  const handleCategory = (cat: string) => {
    setCategory(cat);
    setSearch(""); // Clear search when changing category

    if (cat === "All") {
      fetchProducts(`${BASE_URL}/All`);
    } else {
      fetchProducts(`${BASE_URL}/Category/${cat}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-[#131921] mb-2">
            All Products
          </h1>
          <p className="text-sm text-[#565959]">
            {!loading && !error && products.length > 0 
              ? `Showing ${products.length} products` 
              : 'Browse our collection'}
          </p>
        </div>

        {/* Search Bar - Amazon Style */}
        <div className="mb-6">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="flex-1 flex">
              <input
                type="text"
                placeholder="Search for spices, dry fruits, dates, saffron..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 px-4 py-2.5 text-sm border-2 border-[#FF9900] rounded-l-md focus:outline-none focus:ring-2 focus:ring-[#FF9900]/50"
              />
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#FEBD69] hover:bg-[#FF9900] text-[#131921] rounded-r-md transition-colors"
              >
                <Search size={20} />
              </button>
            </div>
          </form>
        </div>

        {/* Category Filters - Amazon Style */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <SlidersHorizontal size={18} className="text-[#565959]" />
            <h2 className="text-sm font-semibold text-[#131921]">Filter by Category</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategory(cat)}
                className={`px-4 py-2 text-sm font-medium rounded-md border transition-all ${
                  category === cat
                    ? "bg-[#131921] text-white border-[#131921]"
                    : "bg-white text-[#131921] border-[#D5D9D9] hover:bg-[#F7F7F7] hover:border-[#131921]"
                }`}
              >
                {cat.replace(/([A-Z])/g, ' $1').trim()}
              </button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-lg border border-[#D5D9D9] p-4 animate-pulse"
              >
                <div className="w-full aspect-square bg-[#F0F0F0] rounded-md mb-3"></div>
                <div className="h-4 bg-[#F0F0F0] rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-[#F0F0F0] rounded w-1/2 mb-2"></div>
                <div className="h-5 bg-[#F0F0F0] rounded w-1/3"></div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="text-center py-16 bg-white rounded-lg shadow-sm">
            <div className="max-w-md mx-auto px-4">
              <div className="w-16 h-16 bg-[#FDE2E0] rounded-full flex items-center justify-center mx-auto mb-4">
                <Package size={32} className="text-[#CC0C39]" />
              </div>
              <h3 className="text-lg font-semibold text-[#131921] mb-2">
                Oops! Something went wrong
              </h3>
              <p className="text-sm text-[#565959] mb-4">{error}</p>
              <button
                onClick={() => fetchProducts(`${BASE_URL}/All`)}
                className="px-6 py-2 bg-[#FF9900] hover:bg-[#FA8900] text-white text-sm font-medium rounded-md transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && products.length === 0 && (
          <div className="text-center py-16 bg-white rounded-lg shadow-sm">
            <Package size={48} className="mx-auto text-[#565959] mb-4" />
            <h3 className="text-lg font-semibold text-[#131921] mb-2">
              No products found
            </h3>
            <p className="text-sm text-[#565959] mb-4">
              Try adjusting your search or filter to find what you're looking for
            </p>
            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
                fetchProducts(`${BASE_URL}/All`);
              }}
              className="px-6 py-2 bg-[#FF9900] hover:bg-[#FA8900] text-white text-sm font-medium rounded-md transition-colors"
            >
              View All Products
            </button>
          </div>
        )}

        {/* Products Grid - Amazon/Flipkart Style */}
        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <ProductCard key={product.productId} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;
