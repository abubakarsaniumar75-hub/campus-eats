import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-black text-slate-400 mt-10">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
          
            <h2 className="text-xl font-bold text-white">CampusEats</h2>
          </div>
          <p className="text-sm">Built for students.</p>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-3">For Students</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/vendors" className="hover:text-white">Browse Vendors</Link></li>
            <li><Link to="/vendors" className="hover:text-white">Group Orders</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-3">For Vendors</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/login" className="hover:text-white">Partner With Us</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-3">Company</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">About</a></li>
            <li><a href="#" className="hover:text-white">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 py-3 text-center text-sm">
        © 2026 CampusEats. All rights reserved.
      </div>
    </footer>
  );
}