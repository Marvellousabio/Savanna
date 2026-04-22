import React from 'react';
import { Star, ShieldCheck, ShoppingCart, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  seller: string;
  isEscrow?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ id, name, price, image, category, rating, seller, isEscrow = true }) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-savanna-border bg-white p-3 gap-3 transition-all hover:shadow-lg"
    >
      <Link to={`/product/${id}`} className="relative aspect-square overflow-hidden rounded-xl bg-gray-100">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <button className="absolute right-2 top-2 rounded-full bg-white/80 p-1.5 text-savanna-secondary backdrop-blur-sm transition-colors hover:text-savanna-danger">
          <Heart className="h-3.5 w-3.5" />
        </button>
        {isEscrow && (
          <div className="absolute left-2 top-2 flex items-center space-x-1 rounded bg-white/90 backdrop-blur px-2 py-1 text-[9px] font-bold text-savanna-dark shadow-xs border border-savanna-border/20">
            <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></div>
            <span className="tracking-tighter">ESCROW PROTECTED</span>
          </div>
        )}
      </Link>
      
      <div className="flex flex-1 flex-col">
        <p className="text-[10px] font-bold uppercase tracking-widest text-savanna-secondary">{seller}</p>
        
        <Link to={`/product/${id}`} className="mt-0.5 line-clamp-2 text-sm font-bold text-savanna-dark hover:text-primary transition-colors leading-snug">
          {name}
        </Link>
        
        <div className="mt-auto pt-3 flex items-center justify-between">
          <span className="text-base font-bold text-primary">
            NGN {price.toLocaleString()}
          </span>
          <span className="text-[10px] bg-gray-100 px-2 py-0.5 rounded text-savanna-secondary font-medium">Free Delivery</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
