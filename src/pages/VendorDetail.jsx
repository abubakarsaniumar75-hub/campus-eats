import { useParams, Link } from 'react-router-dom';
import { vendorsData } from '../data/vendors';
import { useCart } from '../context/CartContext';
import FoodImage from '../components/FoodImage';

export default function VendorDetail() {
  const { id } = useParams();
  const vendor = vendorsData.find(v => v.id === parseInt(id));
  const { addToCart } = useCart();

  if (!vendor) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-12 text-center">
        <h2 className="text-2xl font-bold">Vendor not found</h2>
        <Link to="/vendors" className="text-emerald-600 mt-4 inline-block">Back to vendors</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <Link to="/vendors" className="text-slate-500 hover:text-slate-900 text-sm mb-6 inline-block">Back to vendors</Link>
      
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden mb-8">
        <div className="h-64 md:h-80 overflow-hidden bg-slate-100">
          <FoodImage 
            src={vendor.image} 
            alt={vendor.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-8">
          <div className="flex items-start gap-6">
            <div className="flex-1">
              <span className="text-xs font-semibold text-emerald-600 uppercase">{vendor.category}</span>
              <h2 className="text-4xl font-bold text-slate-900 mt-1">{vendor.name}</h2>
              <p className="text-slate-600 mt-2">{vendor.description}</p>
              <div className="flex items-center gap-4 mt-4 text-sm text-slate-500">
                <span>{vendor.rating}</span>
                <span>•</span>
                <span>{vendor.time}</span>
                <span>•</span>
                <span>Free delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <h3 className="text-2xl font-bold text-slate-900 mb-6">Menu</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {vendor.menu.map(item => (
          <div key={item.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
            <div className="h-40 overflow-hidden bg-slate-100">
              <FoodImage 
                src={item.image} 
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h4 className="font-bold text-slate-900">{item.name}</h4>
                  <p className="text-sm text-slate-500 mt-1">{item.description}</p>
                  <p className="text-lg font-bold text-slate-900 mt-2">${item.price.toFixed(2)}</p>
                </div>
                <button 
                  onClick={() => addToCart(item, vendor.name)}
                  className="bg-emerald-600 text-white font-medium px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors ml-4"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}