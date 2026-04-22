import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, Menu, User, ShieldCheck } from 'lucide-react';
import { cn } from '../lib/utils';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled
          ? 'border-b border-savanna-border bg-white/80 backdrop-blur-md py-3'
          : 'bg-transparent py-5'
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center space-x-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white font-bold text-xl leading-none">
            S
          </div>
          <span className="text-2xl font-bold tracking-tight text-primary">
            SAVANNA
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-6">
          <div className="flex bg-gray-100 rounded-full px-4 py-2 items-center w-72 lg:w-96 border border-transparent focus-within:border-primary transition-all">
            <Search className="h-4 w-4 text-savanna-secondary mr-2" />
            <input
              type="text"
              placeholder="Search products, vendors, or services..."
              className="bg-transparent border-none focus:ring-0 text-sm w-full outline-hidden"
            />
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-savanna-secondary">
            <span className="w-2 h-2 bg-primary rounded-full"></span>
            Lagos, NG
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <button className="relative p-2 text-savanna-dark hover:text-primary transition-colors hidden sm:block">
            <ShoppingCart className="h-6 w-6" />
            <span className="absolute top-0 right-0 bg-accent text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              3
            </span>
          </button>

          <Link to="/vendor" className="hidden md:block bg-savanna-dark text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-gray-800 transition-colors shadow-sm">
            Start Selling
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
