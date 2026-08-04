import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Checkout() {
  const { cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [placed, setPlaced] = useState(false);

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setPlaced(true);
    setTimeout(() => {
      clearCart();
      navigate('/');
    }, 2500);
  };

  if (placed) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <div className="text-7xl mb-4">✅</div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Order Placed!</h2>
        <p className="text-slate-600">Your food is being prepared. Redirecting...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-slate-900 mb-8">Checkout</h2>
      
      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <h3 className="font-bold text-lg text-slate-900">Delivery Details</h3>
          <div>
            <label className="text-sm font-medium text-slate-700">Full Name</label>
            <input required type="text" className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700">Dorm / Building</label>
            <input required type="text" placeholder="e.g. Block A, Room 4B" className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700">Phone Number</label>
            <input required type="tel" className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700">Payment Method</label>
            <select className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500">
              <option>Cash on Delivery</option>
              <option>Campus Card</option>
              <option>Mobile Payment</option>
            </select>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 h-fit">
          <h3 className="font-bold text-lg text-slate-900 mb-4">Order Summary</h3>
          <div className="flex justify-between items-center pt-4 border-t border-slate-100">
            <span className="text-lg font-bold text-slate-900">Total</span>
            <span className="text-2xl font-bold text-slate-900">${cartTotal.toFixed(2)}</span>
          </div>
          <button 
            type="submit"
            className="w-full bg-emerald-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors mt-6"
          >
            Place Order
          </button>
        </div>
      </form>
    </div>
  );
}