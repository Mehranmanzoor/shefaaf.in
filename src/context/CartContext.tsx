import React, {
  createContext,
  useState,
  useEffect,
  useContext,
  ReactNode,
} from "react";
import { AuthContext } from "./AuthContext";

interface CartItem {
  cartId: string;
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  total: number;
  imageUrl: string;
  availableStock: number;
}

interface ViewCartResponse {
  success: boolean;
  email: string;
  itemCount: number;
  items: CartItem[];
  totalAmount: number;
}

interface CartContextType {
  cartItems: CartItem[];
  cartCount: number;
  totalAmount: number;
  loading: boolean;
  addToCart: (productId: string, quantity?: number) => Promise<boolean>;
  updateQuantity: (cartId: string, quantity: number) => Promise<boolean>;
  removeFromCart: (cartId: string) => Promise<boolean>;
  clearCart: () => Promise<boolean>;
  refreshCart: () => Promise<void>;
}

export const CartContext = createContext<CartContextType>({
  cartItems: [],
  cartCount: 0,
  totalAmount: 0,
  loading: false,
  addToCart: async () => false,
  updateQuantity: async () => false,
  removeFromCart: async () => false,
  clearCart: async () => false,
  refreshCart: async () => {},
});

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const { isAuthenticated, user } = useContext(AuthContext);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [totalAmount, setTotalAmount] = useState(0);

  const BASE_URL = "http://localhost:5099/v1/Cart";

  const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
  };

  const refreshCart = async (): Promise<void> => {
    if (!isAuthenticated || !user?.email) {
      setCartItems([]);
      setTotalAmount(0);
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(
        `${BASE_URL}/View?email=${encodeURIComponent(user.email)}`,
        {
          method: "GET",
          headers: getAuthHeaders(),
        }
      );

      if (!response.ok) {
        if (response.status === 404) {
          setCartItems([]);
          setTotalAmount(0);
        }
        return;
      }
      const data: ViewCartResponse = await response.json();
      if (data.success) {
        setCartItems(data.items || []);
        setTotalAmount(data.totalAmount || 0);
        window.dispatchEvent(new CustomEvent("cartUpdated"));
      }
    } catch (error) {
      console.error("Error fetching cart:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshCart();
  }, [isAuthenticated, user?.email]);

  const addToCart = async (
    productId: string,
    quantity: number = 1
  ): Promise<boolean> => {
    if (!isAuthenticated || !user?.email) {
      alert("Please login to add items to cart");
      return false;
    }

    if (!productId.trim()) {
      alert("Invalid product ID");
      return false;
    }

    try {
      const response = await fetch(`${BASE_URL}/Add`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          email: user.email,
          productId,
          quantity,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        await refreshCart();
        return true;
      } else {
        alert(data.message || "Failed to add to cart");
        return false;
      }
    } catch {
      alert("Network error. Please try again.");
      return false;
    }
  };

  const updateQuantity = async (
    cartId: string,
    quantity: number
  ): Promise<boolean> => {
    if (!isAuthenticated || !user?.email) return false;

    try {
      const response = await fetch(`${BASE_URL}/Update`, {
        method: "PUT",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          email: user.email,
          cartId,
          quantity,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        await refreshCart();
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const removeFromCart = async (cartId: string): Promise<boolean> => {
    if (!isAuthenticated || !user?.email) return false;

    try {
      const response = await fetch(
        `${BASE_URL}/Remove?email=${encodeURIComponent(user.email)}&cartId=${cartId}`,
        {
          method: "DELETE",
          headers: getAuthHeaders(),
        }
      );

      const data = await response.json();

      if (response.ok && data.success) {
        await refreshCart();
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const clearCart = async (): Promise<boolean> => {
    if (!isAuthenticated || !user?.email) return false;

    try {
      const response = await fetch(
        `${BASE_URL}/Clear?email=${encodeURIComponent(user.email)}`,
        {
          method: "DELETE",
          headers: getAuthHeaders(),
        }
      );

      const data = await response.json();

      if (response.ok && data.success) {
        await refreshCart();
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount: cartItems.length,
        totalAmount,
        loading,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        refreshCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
