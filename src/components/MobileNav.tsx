import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Search, ShoppingBag, User, Heart } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLocation } from 'react-router-dom';

const MobileNav: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Search, label: 'Explore', path: '/marketplace' },
    { icon: ShoppingBag, label: 'Shop', path: '/marketplace' },
    { icon: Heart, label: 'Saved', path: '/wishlist' },
    { icon: User, label: 'Profile', path: '/vendor' },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-8 rounded-full border border-white/10 bg-savanna-dark px-6 py-3 text-white shadow-2xl md:hidden">
      {navItems.slice(0, 4).map((item) => (
        <Link
          key={item.label}
          to={item.path}
          className={cn(
            'flex flex-col items-center gap-1 transition-all active:scale-90',
            location.pathname === item.path ? 'opacity-100' : 'opacity-50 hover:opacity-100'
          )}
        >
          <item.icon className="h-5 w-5" />
          <span className="text-[9px] font-medium">{item.label}</span>
        </Link>
      ))}
    </div>
  );
};

export default MobileNav;
