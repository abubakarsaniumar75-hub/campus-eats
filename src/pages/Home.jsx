import { Link } from 'react-router-dom';
import { vendorsData } from '../data/vendors';
import { useState } from 'react';
import FoodImage from '../components/FoodImage';

export default function Home() {
  const [joined, setJoined] = useState(false);
  const featured = vendorsData.slice(0, 3);

  return (
    <div>
      {/* Custom CSS for floating animation */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes float-reverse {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(20px) rotate(-5deg); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-delayed { animation: float 7s ease-in-out infinite 1s; }
        .animate-float-slow { animation: float-reverse 8s ease-in-out infinite 2s; }
      `}</style>

      {/* UNIQUE HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 relative overflow-hidden">
        
        {/* Floating Food Background */}
        <div className="absolute inset-0 -z-10 hidden lg:block">
          {/* Soft glowing background to make food pop */}
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-50 rounded-full blur-3xl opacity-60"></div>
          
          {/* Scattered floating food images */}
          <div className="absolute top-20 left-[45%] w-16 h-16 rounded-full overflow-hidden shadow-lg border-4 border-white animate-float">
            <FoodImage src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&auto=format&fit=crop&q=80" alt="Burger" className="w-full h-full object-cover" />
          </div>
          <div className="absolute top-40 right-[10%] w-14 h-14 rounded-full overflow-hidden shadow-lg border-4 border-white animate-float-delayed">
            <FoodImage src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200&auto=format&fit=crop&q=80" alt="Pizza" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-32 left-[40%] w-12 h-12 rounded-full overflow-hidden shadow-lg border-4 border-white animate-float-slow">
            <FoodImage src="https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=200&auto=format&fit=crop&q=80" alt="Taco" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-20 right-[25%] w-16 h-16 rounded-full overflow-hidden shadow-lg border-4 border-white animate-float">
            <FoodImage src="https://images.unsplash.com/photo-1551024601-bec78aea704b?w=200&auto=format&fit=crop&q=80" alt="Donut" className="w-full h-full object-cover" />
          </div>
          <div className="absolute top-60 left-[30%] w-10 h-10 rounded-full overflow-hidden shadow-lg border-4 border-white animate-float-delayed">
            <FoodImage src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=200&auto=format&fit=crop&q=80" alt="Sushi" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-40 left-[55%] w-14 h-14 rounded-full overflow-hidden shadow-lg border-4 border-white animate-float-slow">
            <FoodImage src="https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=200&auto=format&fit=crop&q=80" alt="Fries" className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
          
          {/* Left Side: Text Content */}
          <div className="max-w-xl">
            <span className="inline-block bg-emerald-100 text-emerald-800 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
              Exclusive for Campus Students
            </span>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 tracking-tight leading-[1.1]">
              Good food, <br/> delivered right <br/> to your dorm.
            </h2>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-lg">
              Discover the best local vendors around campus. Skip the lines, split the bill with your friends, and get fresh meals delivered before your next class.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link to="/vendors" className="bg-emerald-600 text-white font-semibold px-8 py-4 rounded-xl hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/20 text-center">
                Order Now
              </Link>
              <button 
                onClick={() => {
                  document.getElementById('group-orders')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white text-slate-700 font-semibold px-8 py-4 rounded-xl border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all"
              >
                View Group Discounts
              </button>
            </div>
            
            {/* Trust indicators */}
            <div className="mt-10 flex items-center gap-6 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <span>Free campus delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <span>Secure payments</span>
              </div>
            </div>
          </div>

          {/* Right Side: Main Image Composition */}
          <div className="relative hidden lg:flex items-center justify-center">
            
            {/* Main Image Wrapper */}
            <div className="relative w-full max-w-md">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5]">
                <FoodImage 
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop&q=80" 
                  alt="Delicious food spread"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Card 1: Top Rated */}
              <div className="absolute -left-8 top-12 bg-white p-3 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3 animate-float-delayed">
                <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600 font-bold text-sm">
                  4.9
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wide">Top Rated</p>
                  <p className="text-xs font-bold text-slate-900">Campus <span className='text-green-500'>Eats</span></p>
                </div>
              </div>

              {/* Floating Card 2: Fast Delivery */}
              <div className="absolute -right-8 bottom-16 bg-white p-3 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3 animate-float">
                <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 font-bold text-sm">
                  15m
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wide">Avg. Delivery</p>
                  <p className="text-xs font-bold text-slate-900">Super <span className='text-green-500'>Fast</span></p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Featured Vendors */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900">Popular on Campus</h3>
            <p className="text-slate-500 mt-1">Updated just now</p>
          </div>
          <Link to="/vendors" className="text-emerald-600 font-medium hover:text-emerald-700 transition-colors hidden md:block">
            View all vendors
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((vendor) => (
            <Link 
              key={vendor.id} 
              to={`/vendors/${vendor.id}`}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer group"
            >
              <div className="h-48 overflow-hidden bg-slate-100">
                <FoodImage 
                  src={vendor.image} 
                  alt={vendor.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-slate-900">{vendor.name}</h4>
                    <p className="text-slate-500 mt-1">{vendor.special}</p>
                  </div>
                  <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2 py-1 rounded-lg text-sm font-medium ml-2">
                    {vendor.rating}
                  </div>
                </div>
                <div className="flex items-center text-sm text-slate-400 mt-3 gap-3">
                  <span>{vendor.time}</span>
                  <span>•</span>
                  <span>Free delivery</span>
                </div>
                <div className="flex justify-between items-center mt-6 pt-4 border-t border-slate-100">
                  <span className="text-2xl font-bold text-slate-900">{vendor.price}</span>
                  <span className="text-emerald-600 font-medium text-sm">View Menu</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Group Order */}
      <section id="group-orders" className="max-w-7xl mx-auto px-6 pb-16">
        <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div className="max-w-lg">
              <span className="inline-block bg-white text-emerald-700 text-xs font-bold px-3 py-1 rounded-full mb-4 border border-emerald-200">
                DORM 4B • BLOCK A
              </span>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                Save on delivery with a Group Order
              </h3>
              <p className="text-slate-600 mt-3 text-lg">
                Pool your orders with your dormmates. If 5 or more people join, delivery is completely free. 
              </p>
              <div className="mt-6 w-full bg-white rounded-full h-3 border border-emerald-200 overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full transition-all duration-700" style={{ width: joined ? '80%' : '60%' }}></div>
              </div>
              <p className="text-sm text-slate-500 mt-2 font-medium">
                {joined ? '4 of 5 students joined • 12 mins left' : '3 of 5 students joined • 12 mins left'}
              </p>
            </div>
            <div className="w-full md:w-auto">
              {!joined ? (
                <button onClick={() => setJoined(true)} className="w-full md:w-auto bg-emerald-600 text-white text-lg font-semibold px-8 py-4 rounded-xl hover:bg-emerald-700 transition-colors shadow-sm">
                  Join this Order
                </button>
              ) : (
                <div className="bg-white text-emerald-700 text-lg font-semibold px-8 py-4 rounded-xl border border-emerald-200 text-center">
                  You're In!
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}