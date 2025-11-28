// src/components/ProductCard.tsx
import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Star, Heart, Package, CheckCircle } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

interface Product {
  productId: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  description?: string;
  weight?: string;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigate = useNavigate();
  const { isAuthenticated } = useContext(AuthContext);
  const { addToCart } = useContext(CartContext);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const {
    productId = '',
    name = 'Product Name',
    price = 0,
    imageUrl = '',
    category = 'General',
    weight = '',
  } = product || {};

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();

    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setAdding(true);
    const success = await addToCart(productId, 1);
    setAdding(false);

    if (success) {
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    // Wishlist logic here
  };

  return (
    <Link
      to={`/products/${productId}`}
      className="group bg-white border border-[#D5D9D9] rounded-lg overflow-hidden hover:shadow-lg hover:border-[#C7511F] transition-all duration-300"
    >
      {/* Image Container */}
      <div className="relative w-full aspect-square bg-gradient-to-br from-[#FAFAFA] to-[#F5F5F5] overflow-hidden">
        {imageUrl && imageUrl.trim() !== '' ? (
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              const parent = target.parentElement;
              if (parent) {
                parent.innerHTML = `
                  <div class="w-full h-full flex items-center justify-center">
                    <div class="text-center p-4">
                      <svg class="w-16 h-16 mx-auto text-gray-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
                      </svg>
                      <p class="text-xs text-gray-400 font-medium">Image Not Available</p>
                    </div>
                  </div>
                `;
              }
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center p-4">
              <Package size={48} className="mx-auto text-gray-300 mb-2" />
              <p className="text-xs text-gray-400 font-medium">No Image</p>
            </div>
          </div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className="absolute top-2 right-2 p-1.5 bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:bg-white hover:scale-110 transition-all z-10"
        >
          <Heart size={16} className="text-[#565959] hover:text-[#C7511F] hover:fill-[#C7511F] transition-colors" />
        </button>

        {/* Category Badge */}
        {category && (
          <div className="absolute top-2 left-2 px-2 py-1 bg-[#232F3E] text-white text-[10px] font-bold rounded uppercase">
            {category}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-3 space-y-2">
        {/* Product Name */}
        <h3 className="text-sm font-medium text-[#0F1111] line-clamp-2 leading-snug group-hover:text-[#C7511F] transition-colors min-h-[40px]">
          {name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 px-1.5 py-0.5 bg-[#232F3E] rounded text-white text-xs font-semibold">
            <span>4.5</span>
            <Star size={10} fill="white" />
          </div>
          <span className="text-xs text-[#565959]">(2.1k)</span>
        </div>

        {/* Weight/Pack Info */}
        {weight && (
          <p className="text-xs text-[#565959]">Pack: {weight}</p>
        )}

        {/* Price */}
        <div className="flex items-baseline gap-2 pt-1">
          <span className="text-xl font-bold text-[#B12704]">
            ₹{price.toFixed(0)}
          </span>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={adding || added}
          className={`w-full mt-2 py-2 px-3 rounded-lg transition-all text-xs font-semibold flex items-center justify-center gap-1.5 ${
            added
              ? 'bg-[#067D62] text-white'
              : 'bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111]'
          } disabled:opacity-70 disabled:cursor-not-allowed`}
        >
          {adding ? (
            <>
              <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Adding...</span>
            </>
          ) : added ? (
            <>
              <CheckCircle size={14} />
              <span>Added to Cart</span>
            </>
          ) : (
            <>
              <ShoppingCart size={14} />
              <span>Add to Cart</span>
            </>
          )}
        </button>
      </div>
    </Link>
  );
};

export default ProductCard;
