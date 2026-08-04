import { Link, useNavigate } from 'react-router-dom'; // Add useNavigate
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext'; // Add this

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();
  const { isLoggedIn } = useAuth(); // Add this
  const navigate = useNavigate(); // Add this

  // Redirect to login if not logged in
  if (!isLoggedIn) {
    navigate('/login');
    return null;
  }

  if (cartItems.length === 0) {
// ... keep the rest of the JSX exactly the same ...
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Your cart is empty</h2>
        <p className="text-slate-500 mb-6">Add some delicious food to get started!</p>
        <Link to="/vendors" className="bg-emerald-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors inline-block">
          Browse Vendors
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-slate-900 mb-8">Your Cart</h2>
      
      <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
        {cartItems.map(item => (
          <div key={item.id} className="p-6 flex justify-between items-center">
            <div className="flex-1">
              <p className="text-xs text-slate-400 uppercase font-semibold">{item.vendor}</p>
              <h4 className="font-bold text-slate-900 mt-1">{item.name}</h4>
              <p className="text-slate-600 mt-1">${item.price.toFixed(2)} each</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 border border-slate-300 rounded-lg">
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="px-3 py-1 hover:bg-slate-50 font-bold"
                >−</button>
                <span className="px-2 font-semibold">{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="px-3 py-1 hover:bg-slate-50 font-bold"
                >+</button>
              </div>
              <p className="font-bold text-slate-900 w-20 text-right">${(item.price * item.quantity).toFixed(2)}</p>
              <button 
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 hover:text-red-700 text-sm"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 mt-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-slate-600">Subtotal</span>
          <span className="font-bold text-slate-900">${cartTotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between items-center mb-4">
          <span className="text-slate-600">Delivery</span>
          <span className="font-bold text-emerald-600">FREE</span>
        </div>
        <div className="flex justify-between items-center pt-4 border-t border-slate-100">
          <span className="text-lg font-bold text-slate-900">Total</span>
          <span className="text-2xl font-bold text-slate-900">${cartTotal.toFixed(2)}</span>
        </div>
        <Link 
          to="/checkout"
          className="block w-full bg-emerald-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors text-center mt-6"
        >
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}