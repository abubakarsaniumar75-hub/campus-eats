import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [role, setRole] = useState('student');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // 1. Set the user as logged in with their specific role
    login(role);
    
    // 2. Redirect based on the role
    if (role === 'vendor') {
      navigate('/vendor-dashboard');
    } else {
      navigate('/cart');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-12 bg-slate-50">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Welcome back</h2>
          <p className="text-slate-500 mt-2">Log in to your CampusEats account</p>
        </div>

        {/* Role Toggle */}
        <div className="flex gap-2 mb-6 bg-slate-100 p-1 rounded-lg">
          <button 
            type="button"
            onClick={() => setRole('student')}
            className={`flex-1 py-2 rounded-md font-medium text-sm transition-all ${role === 'student' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
          >
            Student
          </button>
          <button 
            type="button"
            onClick={() => setRole('vendor')}
            className={`flex-1 py-2 rounded-md font-medium text-sm transition-all ${role === 'vendor' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
          >
            Vendor
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1">Email Address</label>
            <input required type="email" className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="vendor@campuseats.com" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1">Password</label>
            <input required type="password" className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="••••••••" />
          </div>
          
          <button type="submit" className="w-full bg-emerald-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors mt-2">
            Log In
          </button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-6">
          Don't have an account?{' '}
          <Link to="/signup" className="text-emerald-600 font-semibold hover:text-emerald-700">
            Get Started
          </Link>
        </p>
      </div>
    </div>
  );
}