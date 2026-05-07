import { Search, Menu, User, Gamepad2, LayoutDashboard } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  
  const navLinks = [
    { name: 'خانه', path: '/' },
    { name: 'بازی‌ها', path: '/games' },
    { name: 'تییر لیست', path: '/tier-list' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-border px-4 md:px-8 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-brand-primary rounded-lg flex items-center justify-center text-white font-black text-xl italic transition-transform group-hover:rotate-6">
              GN
            </div>
            <span className="text-2xl font-black tracking-tight text-white">گیمنِکس</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-6 font-bold text-sm">
            {navLinks.map((link) => (
              <Link 
                key={link.path}
                to={link.path} 
                className={`transition-colors hover:text-brand-primary ${
                  location.pathname === link.path ? 'text-brand-primary border-b-2 border-brand-primary' : 'text-slate-400'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden sm:block">
            <input 
              type="text" 
              placeholder="جستجوی کاراکتر..."
              className="bg-background/50 border border-border rounded-lg px-4 py-1.5 pr-10 text-xs focus:outline-none focus:ring-2 focus:ring-brand-primary w-64 text-slate-200"
            />
            <Search className="absolute left-3 top-2 w-4 h-4 text-slate-500" />
          </div>
          
          <Link to="/admin" className="p-2 border border-border rounded-lg hover:bg-surface-hover transition-colors text-slate-400">
            <LayoutDashboard className="w-5 h-5" />
          </Link>
          
          <button className="btn-primary text-sm !py-1.5 !px-4">
            ورود / عضویت
          </button>
        </div>
      </div>
    </nav>
  );
}
