import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { cartCount, cartItems, cartTotal } = useCart();
  const { isLoggedIn, userRole, logout } = useAuth();
  const [showCartDropdown, setShowCartDropdown] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setShowCartDropdown(false);
    navigate('/');
  };

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl ml-10 mx-auto px-6 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <img 
            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100&auto=format&fit=crop&q=80" 
            alt="CampusEats Logo" 
            className="h-10 w-10 rounded-xl object-cover shadow-sm border border-slate-100" 
          />
          <h1 className="text-xl font-bold text-slate-900 tracking-tight hidden sm:block">Campus<span className='text-green-600'>Eats</span></h1>
        </Link>
        <div className="flex-1 flex justify-center items-center">
          {isLoggedIn && (
            <span className="text-base font-bold text-slate-800">
              Hello, <span className="text-emerald-600 capitalize">{userRole}</span>!
            </span>
          )}
        </div>
        <div className="flex items-center gap-4 shrink-0">
          
          {/* 1. Browse Link (Visible to Guests and Students) */}
          {(!isLoggedIn || userRole === 'student') && (
            <Link to="/vendors" className="text-slate-600 hover:text-slate-900 font-medium transition-colors">
              Browse...
            </Link>
          )}
          {isLoggedIn && userRole === 'student' && (
            <>
              <Link to="/cart" className="text-slate-600 hover:text-slate-900 font-medium transition-colors hidden md:block">
                My Orders
              </Link>
              <div className="relative">
                <button 
                  onClick={() => setShowCartDropdown(!showCartDropdown)}
                  className="relative bg-emerald-600 text-white font-medium px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors flex items-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                  </svg>
                  Cart ({cartCount})
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                      {cartCount}
                    </span>
                  )}
                </button>
                {showCartDropdown && cartCount > 0 && (
                  <div className="absolute right-0 mt-3 w-80 bg-white border border-slate-200 rounded-xl shadow-2xl p-4 z-50">
                    <h4 className="font-bold text-slate-900 mb-3 pb-2 border-b border-slate-100">Your Cart Summary</h4>
                    <div className="max-h-60 overflow-y-auto space-y-3">
                      {cartItems.map(item => (
                        <div key={item.id} className="flex justify-between items-center text-sm">
                          <div>
                            <p className="font-medium text-slate-800">{item.name}</p>
                            <p className="text-xs text-slate-500">x{item.quantity} • {item.vendor}</p>
                          </div>
                          <span className="font-bold text-slate-900">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-slate-100 pt-3 mt-3 flex justify-between items-center">
                      <span className="font-bold text-slate-900">Total</span>
                      <span className="font-black text-lg text-emerald-600">${cartTotal.toFixed(2)}</span>
                    </div>
                    <Link 
                      to="/cart" 
                      onClick={() => setShowCartDropdown(false)}
                      className="block w-full bg-slate-900 text-white text-center py-2.5 rounded-lg mt-4 font-semibold hover:bg-emerald-600 transition-colors"
                    >
                      View Full Cart & Checkout
                    </Link>
                  </div>
                )}
              </div>
            </>
          )}
          {isLoggedIn && userRole === 'vendor' && (
            <>
              <Link to="/vendor-dashboard" className="text-emerald-600 font-bold transition-colors">
                Dashboard
              </Link>
              <Link to="/vendors" className="text-slate-600 hover:text-slate-900 font-medium transition-colors hidden md:block">
                Storefront
              </Link>
            </>
          )}
          {!isLoggedIn ? (
            <>
             
              <Link to="/signup" className="bg-emerald-600 text-white font-medium px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors">
                Get Started
              </Link>
               <Link to="/login" className="text-slate-600 hover:text-black font-medium transition-colors">
                Login
              </Link>
            </>
          ) : (
            <button 
              onClick={handleLogout}
              className="text-slate-500 hover:text-red-600 font-medium transition-colors text-sm border border-slate-200 px-4 py-2 rounded-lg hover:bg-red-50"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}