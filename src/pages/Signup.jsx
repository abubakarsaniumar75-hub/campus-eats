import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const [role, setRole] = useState('student');
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    studentId: '',
    dormBuilding: '',
    paymentMethod: 'Cash'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    login(role);
    if (role === 'vendor') {
      navigate('/vendor-dashboard');
    } else {
      navigate('/cart');
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 bg-slate-50">
      <div className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
        
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Create your account</h2>
          <p className="text-slate-500 text-sm mt-1">Join CampusEats in less than a minute</p>
        </div>

        {/* Role Toggle */}
        <div className="flex gap-2 mb-6 bg-slate-100 p-1 rounded-lg max-w-xs mx-auto">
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
          
          {/* Row 1: Name & Phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">Full Name</label>
              <input 
                required type="text" name="fullName" value={formData.fullName} onChange={handleChange}
                className="w-full mt-1 px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" 
                placeholder="John Doe" 
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">Phone Number</label>
              <input 
                required type="tel" name="phone" value={formData.phone} onChange={handleChange}
                className="w-full mt-1 px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" 
                placeholder="+234 903 157 7974" 
              />
            </div>
          </div>

          {/* Row 2: Email & Password */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">Email Address</label>
              <input 
                required type="email" name="email" value={formData.email} onChange={handleChange}
                className="w-full mt-1 px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" 
                placeholder="Abubakar@email.com" 
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">Password</label>
              <input 
                required type="password" name="password" value={formData.password} onChange={handleChange}
                className="w-full mt-1 px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" 
                placeholder="Abubakar" 
              />
            </div>
          </div>

          {/* Student Specific Fields */}
          {role === 'student' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
              <div>
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">Student ID</label>
                <input 
                  required type="text" name="studentId" value={formData.studentId} onChange={handleChange}
                  className="w-full mt-1 px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500" 
                  placeholder="2024001" 
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">Dorm / Block</label>
                <select 
                  required name="dormBuilding" value={formData.dormBuilding} onChange={handleChange}
                  className="w-full mt-1 px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                >
                  <option value="">Select...</option>
                  <option value="Block A">Block A</option>
                  <option value="Block B">Block B</option>
                  <option value="Block C">Block C</option>
                  <option value="Hostel 1">Hostel 1</option>
                </select>
              </div>
                <div className="md:col-span-1">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide block mb-2">Preferred Payment</label>
                <div className="flex flex-wrap gap-2">
                  {['Cash', 'Campus Card', 'Bank Transfer'].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setFormData({ ...formData, paymentMethod: option })}
                      className={`px-3 py-1.5 rounded-md text-xs font-bold border transition-all ${
                        formData.paymentMethod === option
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                          : 'bg-white text-slate-500 border-slate-200 hover:border-emerald-400 hover:text-emerald-600'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Terms */}
          <div className="flex items-start gap-2 pt-2">
            <input required type="checkbox" className="mt-1 w-4 h-4 text-emerald-600 border-slate-300 rounded focus:ring-emerald-500" />
            <span className="text-xs text-slate-500">
              I agree to the Terms of Service and confirm I am at least 18 years old.
            </span>
          </div>

          {/* Submit */}
          <button type="submit" className="w-full bg-emerald-600 text-white font-bold py-3 rounded-lg hover:bg-emerald-700 transition-colors mt-2">
            Create Account
          </button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-emerald-600 font-semibold hover:text-emerald-700">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
} 