import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Star, CheckCircle } from "lucide-react";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

interface Product {
  productId: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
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

  const { productId, name, price, imageUrl, category } = product;

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      navigate("/login");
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

  return (
    <Link
      to={`/products/${productId}`}
      className="group bg-white border border-[#D5D9D9] rounded-lg overflow-hidden hover:shadow-lg hover:border-[#C7511F] transition-all duration-300"
    >
      <div className="relative w-full aspect-square bg-gradient-to-br from-[#FAFAFA] to-[#F5F5F5] overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <ShoppingCart size={48} className="text-gray-300" />
          </div>
        )}
        {category && (
          <div className="absolute top-2 left-2 px-2 py-1 bg-[#232F3E] text-white text-[10px] font-bold rounded uppercase">
            {category}
          </div>
        )}
      </div>

      <div className="p-3 space-y-2">
        <h3 className="text-sm font-medium text-[#0F1111] line-clamp-2 leading-snug group-hover:text-[#C7511F] transition-colors min-h-[40px]">
          {name}
        </h3>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 px-1.5 py-0.5 bg-[#232F3E] rounded text-white text-xs font-semibold">
            <span>4.5</span>
            <Star size={10} fill="white" />
          </div>
          <span className="text-xs text-[#565959]">(2.1k)</span>
        </div>

        <div className="flex items-baseline gap-2 pt-1">
          <span className="text-xl font-bold text-[#B12704]">{price.toFixed(0)}</span>
        </div>

        <button
          onClick={handleAddToCart}
          disabled={adding || added}
          type="button"
          className={`w-full mt-2 py-2 px-3 rounded-lg transition-all text-xs font-semibold flex items-center justify-center gap-1.5 ${
            added ? "bg-[#067D62] text-white" : "bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111]"
          } disabled:opacity-70 disabled:cursor-not-allowed`}
        >
          {adding ? (
            <>
              <svg
                className="animate-spin h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              <span>Adding...</span>
            </>
          ) : added ? (
            <>
              <CheckCircle size={14} />
              <span>Added!</span>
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
