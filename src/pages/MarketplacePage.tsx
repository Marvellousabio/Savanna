import React, { useState } from 'react';
import { Search, Filter, ChevronDown, SlidersHorizontal, LayoutGrid, List, Star } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { cn } from '../lib/utils';

const categories = ['All', 'Fashion', 'Phones', 'Electronics', 'Beauty', 'Home', 'Food', 'Auto', 'Agriculture', 'Services'];

const sampleProducts = [
  { id: '1', name: 'Premium Leather Agbada Set', price: 45000, image: 'https://picsum.photos/seed/fashion/500/500', category: 'Fashion', rating: 4.8, seller: 'Royal Stitch Lagos' },
  { id: '2', name: 'MacBook Pro M2 14-inch', price: 1200000, image: 'https://picsum.photos/seed/tech/500/500', category: 'Electronics', rating: 4.9, seller: 'TechHub Abuja' },
  { id: '3', name: 'Organic Honey (500ml)', price: 3500, image: 'https://picsum.photos/seed/food/500/500', category: 'Food', rating: 4.7, seller: 'Northern Farms' },
  { id: '4', name: 'Beats Studio Pro - Sand', price: 280000, image: 'https://picsum.photos/seed/audio/500/500', category: 'Electronics', rating: 4.6, seller: 'Gadget Junkie' },
  { id: '5', name: 'Ghanian Kente Wrap Tailored', price: 65000, image: 'https://picsum.photos/seed/kente/500/500', category: 'Fashion', rating: 5.0, seller: 'Accra Looms' },
  { id: '6', name: 'Serum Vitamin C + E', price: 12500, image: 'https://picsum.photos/seed/beauty/500/500', category: 'Beauty', rating: 4.5, seller: 'Glow Up Shop' },
  { id: '7', name: 'Smart Solar Inverter 5KVA', price: 850000, image: 'https://picsum.photos/seed/solar/500/500', category: 'Electronics', rating: 4.8, seller: 'Clean Energy' },
  { id: '8', name: 'Afrometric Rug - Large', price: 55000, image: 'https://picsum.photos/seed/rug/500/500', category: 'Home', rating: 4.9, seller: 'Interior West' }
];

const MarketplacePage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    <div className="min-h-screen bg-savanna-surface pb-24">
      {/* Top Banner/Search Area */}
      <div className="bg-white border-b border-savanna-border py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold text-savanna-dark">Explore Marketplace</h1>
          <p className="mt-2 text-savanna-secondary">Browse verified products from vendors across West Africa.</p>
          
          <div className="mt-8 flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-savanna-secondary" />
              <input
                type="text"
                placeholder="Search by name, category or vendor..."
                className="h-14 w-full rounded-2xl border border-savanna-border pl-12 pr-4 text-base focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all shadow-sm"
              />
            </div>
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center justify-center space-x-2 rounded-2xl border border-savanna-border bg-white px-8 py-4 font-bold text-savanna-dark hover:bg-savanna-surface md:w-auto"
            >
              <Filter className="h-5 w-5" />
              <span>Filters</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        <div className="flex items-start gap-8">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden w-64 lg:block space-y-8 sticky top-32">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-savanna-dark mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={cn(
                      "flex w-full items-center justify-between px-3 py-2 text-sm font-medium rounded-xl transition-colors",
                      activeCategory === cat ? "bg-primary/10 text-primary" : "text-savanna-secondary hover:bg-white hover:text-savanna-dark"
                    )}
                  >
                    <span>{cat}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-savanna-dark mb-4">Price Range</h3>
              <div className="space-y-4">
                <input type="range" className="w-full accent-primary" />
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1 rounded-lg border border-savanna-border p-2 bg-white text-xs">Min: 0</div>
                  <div className="flex-1 rounded-lg border border-savanna-border p-2 bg-white text-xs">Max: 1M+</div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-savanna-dark mb-4">Seller Rating</h3>
              <div className="space-y-2">
                {[4, 3, 2].map((num) => (
                  <label key={num} className="flex items-center space-x-3 cursor-pointer">
                    <input type="checkbox" className="h-4 w-4 rounded border-savanna-border text-primary focus:ring-primary" />
                    <div className="flex items-center text-xs text-savanna-secondary">
                      <Star className="h-3 w-3 fill-accent text-accent mr-1" />
                      {num}+ Stars
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col gap-6">
            {/* Toolbar */}
            <div className="flex items-center justify-between border-b border-savanna-border pb-4">
              <span className="text-sm text-savanna-secondary font-medium">Showing 1,240 results</span>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 rounded-lg bg-white border border-savanna-border p-1">
                  <button className="p-1.5 rounded bg-savanna-surface text-savanna-dark"><LayoutGrid className="h-4 w-4" /></button>
                  <button className="p-1.5 rounded text-savanna-secondary hover:bg-savanna-surface"><List className="h-4 w-4" /></button>
                </div>
                <button className="flex items-center space-x-2 text-sm font-bold text-savanna-dark">
                  <span>Newest First</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {sampleProducts.map((p) => (
                <ProductCard key={p.id} {...p} />
              ))}
              {/* Duplicate for demo */}
              {sampleProducts.map((p) => (
                <ProductCard key={p.id + 'dupe'} {...p} />
              ))}
            </div>
            
            {/* Pagination */}
            <div className="mt-12 flex items-center justify-center space-x-2">
              <button className="px-4 py-2 rounded-xl border border-savanna-border bg-white text-sm font-bold text-savanna-dark hover:bg-savanna-surface disabled:opacity-50">Prev</button>
              <button className="h-10 w-10 rounded-xl bg-primary text-white font-bold text-sm">1</button>
              <button className="h-10 w-10 rounded-xl bg-white border border-savanna-border text-savanna-dark font-bold text-sm hover:bg-savanna-surface">2</button>
              <button className="h-10 w-10 rounded-xl bg-white border border-savanna-border text-savanna-dark font-bold text-sm hover:bg-savanna-surface">3</button>
              <button className="px-4 py-2 rounded-xl border border-savanna-border bg-white text-sm font-bold text-savanna-dark hover:bg-savanna-surface">Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketplacePage;
