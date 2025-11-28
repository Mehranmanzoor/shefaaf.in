// src/pages/CartPage.tsx
import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Package,
  AlertCircle,
  ShoppingBag
} from 'lucide-react';

const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useContext(AuthContext);
  const {
    cartItems,
    cartCount,
    totalAmount,
    loading,
    updateQuantity,
    removeFromCart,
    clearCart
  } = useContext(CartContext);

  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [removingId, setRemovingId] = useState<string | null>(null);

  // Redirect if not authenticated
  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const handleQuantityChange = async (cartId: string, newQuantity: number, maxStock: number) => {
    if (newQuantity < 1 || newQuantity > maxStock) return;

    setUpdatingId(cartId);
    await updateQuantity(cartId, newQuantity);
    setUpdatingId(null);
  };

  const handleRemove = async (cartId: string) => {
    if (window.confirm('Remove this item from cart?')) {
      setRemovingId(cartId);
      await removeFromCart(cartId);
      setRemovingId(null);
    }
  };

  const handleClearCart = async () => {
    if (window.confirm('Are you sure you want to clear your entire cart?')) {
      await clearCart();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#FF9900] mx-auto mb-4"></div>
          <p className="text-[#565959]">Loading your cart...</p>
        </div>
      </div>
    );
  }

  if (cartCount === 0) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] py-12">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-sm border border-[#D5D9D9] p-12 text-center">
            <div className="w-24 h-24 bg-[#F0F0F0] rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingCart size={48} className="text-[#565959]" />
            </div>
            <h2 className="text-2xl font-bold text-[#0F1111] mb-3">
              Your Cart is Empty
            </h2>
            <p className="text-[#565959] mb-6">
              Looks like you haven't added anything to your cart yet.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-8 py-3 bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] font-bold rounded-lg transition-all"
            >
              <ShoppingBag size={20} />
              <span>Continue Shopping</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] py-6">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-[#0F1111] mb-2">
            Shopping Cart
          </h1>
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#565959]">
              {cartCount} {cartCount === 1 ? 'item' : 'items'} in your cart
            </p>
            {cartCount > 0 && (
              <button
                onClick={handleClearCart}
                className="text-sm text-[#C7511F] hover:text-[#B12704] hover:underline font-medium"
              >
                Clear Cart
              </button>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.cartId}
                className="bg-white rounded-lg shadow-sm border border-[#D5D9D9] p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex gap-4">
                  {/* Product Image */}
                  <Link
                    to={`/products/${item.productId}`}
                    className="flex-shrink-0 w-24 h-24 bg-[#F5F5F5] rounded-lg overflow-hidden border border-[#D5D9D9]"
                  >
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.productName}
                        className="w-full h-full object-contain p-2"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Package size={32} className="text-gray-300" />
                      </div>
                    )}
                  </Link>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/products/${item.productId}`}
                      className="text-base font-semibold text-[#0F1111] hover:text-[#C7511F] line-clamp-2 mb-1"
                    >
                      {item.productName}
                    </Link>

                    {/* Stock Info */}
                    {item.availableStock < 10 && (
                      <div className="flex items-center gap-1 text-xs text-[#B12704] mb-2">
                        <AlertCircle size={14} />
                        <span>Only {item.availableStock} left in stock</span>
                      </div>
                    )}

                    {/* Price */}
                    <div className="mb-3">
                      <span className="text-xl font-bold text-[#B12704]">
                        ₹{item.price.toFixed(0)}
                      </span>
                      <span className="text-sm text-[#565959] ml-2">
                        per unit
                      </span>
                    </div>

                    {/* Quantity Controls & Actions */}
                    <div className="flex flex-wrap items-center gap-3">
                      {/* Quantity */}
                      <div className="flex items-center border-2 border-[#D5D9D9] rounded-lg">
                        <button
                          onClick={() =>
                            handleQuantityChange(
                              item.cartId,
                              item.quantity - 1,
                              item.availableStock
                            )
                          }
                          disabled={item.quantity <= 1 || updatingId === item.cartId}
                          className="p-2 hover:bg-[#F7F7F7] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="px-4 py-1 text-sm font-semibold min-w-[40px] text-center">
                          {updatingId === item.cartId ? '...' : item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            handleQuantityChange(
                              item.cartId,
                              item.quantity + 1,
                              item.availableStock
                            )
                          }
                          disabled={
                            item.quantity >= item.availableStock ||
                            updatingId === item.cartId
                          }
                          className="p-2 hover:bg-[#F7F7F7] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => handleRemove(item.cartId)}
                        disabled={removingId === item.cartId}
                        className="flex items-center gap-1 px-3 py-2 text-sm text-[#C7511F] hover:bg-[#FFF5F5] rounded-lg transition-colors disabled:opacity-50"
                      >
                        <Trash2 size={16} />
                        <span>{removingId === item.cartId ? 'Removing...' : 'Remove'}</span>
                      </button>

                      {/* Item Total */}
                      <div className="ml-auto text-right">
                        <p className="text-xs text-[#565959]">Subtotal</p>
                        <p className="text-lg font-bold text-[#0F1111]">
                          ₹{item.total.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-[#D5D9D9] p-6 sticky top-20">
              <h2 className="text-lg font-bold text-[#0F1111] mb-4">
                Order Summary
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-[#565959]">Items ({cartCount}):</span>
                  <span className="font-semibold text-[#0F1111]">
                    ₹{totalAmount.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#565959]">Shipping:</span>
                  <span className="font-semibold text-[#067D62]">FREE</span>
                </div>
                <div className="border-t border-[#D5D9D9] pt-3">
                  <div className="flex justify-between">
                    <span className="text-base font-bold text-[#0F1111]">
                      Order Total:
                    </span>
                    <span className="text-xl font-bold text-[#B12704]">
                      ₹{totalAmount.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full py-3 px-4 bg-gradient-to-r from-[#FFD814] to-[#F7CA00] hover:from-[#F7CA00] hover:to-[#F0B800] text-[#0F1111] font-bold rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={18} />
              </button>

              <Link
                to="/products"
                className="block w-full mt-3 py-2 text-center text-sm text-[#0066C0] hover:text-[#C7511F] hover:underline font-medium"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
