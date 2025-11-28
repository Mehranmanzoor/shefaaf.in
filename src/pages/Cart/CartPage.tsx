import { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import api from '../../lib/api';
import Toast from "../../components/Toast/Toast.tsx";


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

const CartPage = () => {
  const { email } = useContext(AuthContext);
  const [items, setItems] = useState<CartItem[]>([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [toast, setToast] = useState<any>(null);

  const showToast = (message: string, type: string) => {
    setToast({ message, type, onClose: () => setToast(null) });
    setTimeout(() => setToast(null), 2500);
  };

  const fetchCart = async () => {
    try {
      const res = await api.get(`/v1/Cart/View?email=${email}`);
      setItems(res.data.items);
      setTotalAmount(res.data.totalAmount);
    } catch (err) {
      showToast('Failed to load cart', 'error');
    }
  };

  const updateQty = async (cartId: string, qty: number) => {
    try {
      await api.put('/v1/Cart/Update', {
        email,
        cartId,
        quantity: qty,
      });
      fetchCart();
      showToast('Quantity updated', 'success');
    } catch (err) {
      showToast('Error updating quantity', 'error');
    }
  };

  const removeItem = async (cartId: string) => {
    try {
      await api.delete(`/v1/Cart/Remove?email=${email}&cartId=${cartId}`);
      fetchCart();
      showToast('Item removed', 'success');
    } catch {
      showToast('Error removing item', 'error');
    }
  };

  useEffect(() => {
    if (email) fetchCart();
  }, [email]);

  return (
    <div className='max-w-7xl mx-auto px-6 py-10'>
      {toast && <Toast {...toast} />}

      <h1 className='text-3xl font-bold text-green-900 mb-6'>Your Cart</h1>

      {items.length === 0 ? (
        <p className='text-gray-600'>Your cart is empty</p>
      ) : (
        <>
          <div className='space-y-4'>
            {items.map((item) => (
              <div key={item.cartId} className='flex items-center justify-between bg-white shadow p-4 rounded-lg'>

                <div className='flex items-center gap-4'>
                  <img
                    src={item.imageUrl}
                    alt={item.productName}
                    className='w-20 h-20 object-cover rounded'
                  />
                  <div>
                    <h2 className='font-semibold text-lg'>{item.productName}</h2>
                    <p className='text-sm text-gray-600'>{item.price}</p>
                  </div>
                </div>

                <div className='flex items-center gap-4'>
                  <button
                    onClick={() => updateQty(item.cartId, item.quantity - 1)}
                    className='px-3 py-1 bg-gray-200 rounded'
                    disabled={item.quantity <= 1}
                  >-</button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => updateQty(item.cartId, item.quantity + 1)}
                    className='px-3 py-1 bg-gray-200 rounded'
                  >+</button>

                  <button
                    onClick={() => removeItem(item.cartId)}
                    className='px-4 py-1 bg-red-600 text-white rounded'
                  >
                    Remove
                  </button>
                </div>

              </div>
            ))}
          </div>

          <div className='mt-8 text-right'>
            <h2 className='text-2xl font-bold text-green-900'>
              Total: {totalAmount}
            </h2>

            <button className='mt-4 px-6 py-2 bg-green-700 text-white rounded-lg text-lg'>
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
