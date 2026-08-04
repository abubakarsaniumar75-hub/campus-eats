import { Link } from 'react-router-dom';
import { vendorsData } from '../data/vendors';
import { useState } from 'react';
import FoodImage from '../components/FoodImage';

export default function Vendors() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(vendorsData.map(v => v.category))];
  
  const filtered = filter === 'All' ? vendorsData : vendorsData.filter(v => v.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-4xl font-bold text-slate-900 mb-2">All Vendors</h2>
      <p className="text-slate-500 mb-8">Discover {vendorsData.length} vendors near campus</p>

      <div className="flex gap-2 mb-8 flex-wrap">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full font-medium text-sm transition-colors ${
              filter === cat 
                ? 'bg-emerald-600 text-white' 
                : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((vendor) => (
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
                  <span className="text-xs font-semibold text-emerald-600 uppercase">{vendor.category}</span>
                  <h4 className="text-xl font-bold text-slate-900 mt-1">{vendor.name}</h4>
                  <p className="text-slate-500 mt-1 text-sm">{vendor.description}</p>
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
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}