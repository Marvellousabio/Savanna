import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Truck, ArrowRight, Star, ShoppingBag, BarChart3, AppWindow, Users, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

const LandingPage: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-20">
        <div className="grid grid-cols-12 gap-8 h-full">
          {/* Left Sidebar Widgets */}
          <aside className="col-span-12 lg:col-span-2 hidden lg:flex flex-col gap-6">
            <div className="bg-white rounded-2xl border border-savanna-border p-4 flex flex-col gap-1 shadow-sm">
              <h3 className="text-[11px] font-bold text-savanna-secondary uppercase tracking-widest mb-3 px-2">Top Categories</h3>
              {['✨ Top Picks', '📱 Phones', '👠 Fashion', '💄 Beauty', '🚜 Agric'].map((cat, i) => (
                <Link
                  key={cat}
                  to="/marketplace"
                  className={cn(
                    "flex items-center gap-3 px-2 py-2 rounded-lg text-sm transition-all",
                    i === 0 ? "text-primary bg-primary/10 font-bold" : "text-savanna-secondary hover:bg-savanna-surface hover:text-savanna-dark"
                  )}
                >
                  {cat}
                </Link>
              ))}
            </div>
            
            <div className="bg-linear-to-br from-savanna-dark to-gray-700 rounded-2xl p-5 text-white shadow-lg">
              <p className="text-[10px] text-gray-400 mb-1 font-bold tracking-widest uppercase">Escrow Wallet</p>
              <p className="text-xl font-bold mb-5 tracking-tight">₦1,240,500.00</p>
              <div className="space-y-3">
                <div className="flex justify-between text-[10px] text-gray-300 font-bold uppercase tracking-tight">
                  <span>Pending</span>
                  <span className="text-white">₦420,000</span>
                </div>
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-accent h-full w-[65%]"></div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Hero Content */}
          <section className="col-span-12 lg:col-span-7 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl p-10 border border-savanna-border flex flex-col md:flex-row items-center justify-between shadow-xs relative overflow-hidden group"
            >
              <div className="relative z-10">
                <span className="inline-block bg-accent/10 text-accent text-[10px] font-bold px-2 py-1 rounded-md mb-4 tracking-widest uppercase">Verified Vendors Only</span>
                <h1 className="text-4xl lg:text-5xl font-black leading-tight tracking-tighter mb-4 text-savanna-dark">
                  Africa’s Trusted <br/><span className="text-primary underline decoration-primary/20 transition-all group-hover:decoration-primary">Escrow Marketplace</span>
                </h1>
                <p className="text-savanna-secondary text-sm max-w-sm mb-8 leading-relaxed">
                  Funds are only released to vendors after you confirm delivery. Shop across Nigeria & Ghana with 100% confidence.
                </p>
                <Link to="/marketplace" className="inline-flex items-center bg-primary text-white px-10 py-4 rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all">
                  Explore Trending
                </Link>
              </div>
              <div className="mt-10 md:mt-0 w-56 h-56 bg-savanna-surface rounded-full border border-dashed border-savanna-border flex items-center justify-center relative shrink-0">
                <div className="absolute inset-0 bg-radial-gradient from-primary/10 to-transparent rounded-full animate-pulse"></div>
                <div className="z-10 text-center">
                  <p className="text-4xl font-black text-primary tracking-tighter">50k+</p>
                  <p className="text-[10px] text-savanna-secondary font-bold uppercase tracking-widest">Active Orders</p>
                </div>
              </div>
            </motion.div>

            {/* Sub-grid of Featured products */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-2xl border border-savanna-border p-3 flex flex-col gap-3 group">
                  <div className="aspect-square bg-savanna-surface rounded-xl overflow-hidden relative">
                    <div className="absolute top-2 left-2 bg-white/95 backdrop-blur text-[9px] font-bold px-2 py-1 rounded shadow-xs flex items-center gap-1.5 ring-1 ring-black/5">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div> ESCROW PROTECTED
                    </div>
                    <img src={`https://picsum.photos/seed/product${i}/400/400`} className="h-full w-full object-cover grayscale-20 group-hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-savanna-secondary mb-1 uppercase tracking-tight">Verified Store</p>
                    <h4 className="font-bold text-sm leading-snug group-hover:text-primary transition-colors">Premium Item {i}</h4>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-primary font-bold">₦25,000</span>
                      <span className="text-[9px] bg-savanna-surface px-2 py-0.5 rounded font-bold text-savanna-secondary">FREE DELIVERY</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Right Sidebar - Activity Monitor */}
          <aside className="col-span-12 lg:col-span-3 flex flex-col gap-6">
            <div className="bg-white border border-savanna-border rounded-2xl p-6 shadow-xs h-full">
              <h3 className="font-bold text-sm mb-6 flex items-center gap-3 text-savanna-dark">
                <div className="h-2 w-2 rounded-full bg-accent animate-ping"></div>
                Live Escrow Monitor
              </h3>
              <div className="space-y-6">
                {[
                  { tag: 'PAY', title: '₦250k Payment Confirmed', desc: 'Held in escrow • SAV-8291', color: 'bg-primary/10 text-primary' },
                  { tag: 'SHP', title: 'Vendor Shipped', desc: 'Delivery expected in 48h', color: 'bg-accent/10 text-accent' },
                  { tag: 'REL', title: 'Funds Released', desc: 'Buyer confirmed delivery', color: 'bg-blue-50 text-blue-600' }
                ].map((log, i) => (
                  <div key={i} className="flex gap-4">
                    <div className={cn("w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-black text-[10px]", log.color)}>
                      {log.tag}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-savanna-dark">{log.title}</p>
                      <p className="text-[10px] text-savanna-secondary font-medium mt-0.5">{log.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 p-4 bg-primary/5 border border-primary/20 rounded-2xl relative overflow-hidden">
                <Sparkles className="absolute -right-2 -bottom-2 h-12 w-12 text-primary/10 rotate-12" />
                <p className="text-[10px] font-bold text-primary uppercase mb-2 tracking-widest">AI Smart Shop</p>
                <p className="text-[11px] text-primary/80 leading-relaxed font-medium">You have 3 items in your cart that match lower prices from verified vendors.</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-white py-12 border-y border-savanna-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-bold uppercase tracking-widest text-savanna-secondary">Trusted by leading brands across West Africa</p>
          <div className="mt-8 flex flex-wrap justify-center gap-8 opacity-40 grayscale lg:gap-16">
            <span className="text-2xl font-bold">Paystack</span>
            <span className="text-2xl font-bold">Flutterwave</span>
            <span className="text-2xl font-bold">Jumia</span>
            <span className="text-2xl font-bold">GTBank</span>
            <span className="text-2xl font-bold">Axa Mansard</span>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-savanna-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-savanna-dark sm:text-4xl">Built for Trust & Growth</h2>
            <p className="mt-4 text-lg text-savanna-secondary max-w-2xl mx-auto">Savanna provides everything you need to buy and sell safely in the modern African economy.</p>
          </div>

          <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: ShieldCheck, title: 'Secure Escrow', desc: 'Payments are held safely until you confirm delivery.', color: 'text-primary' },
              { icon: Users, title: 'Verified Vendors', desc: 'Every seller undergoes a strict KYC verification process.', color: 'text-accent' },
              { icon: Truck, title: 'Real-time Tracking', desc: 'Know exactly where your package is at every moment.', color: 'text-blue-500' },
              { icon: BarChart3, title: 'Seller Insights', desc: 'Professional tools to manage inventory and sales.', color: 'text-purple-500' }
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-savanna-border bg-white p-8 transition-shadow hover:shadow-xl"
              >
                <div className={cn("mb-5 inline-block rounded-xl border border-savanna-border p-3 bg-savanna-surface", feature.color)}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-savanna-dark">{feature.title}</h3>
                <p className="mt-3 text-sm text-savanna-secondary leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Categories */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-extrabold text-savanna-dark">Featured Categories</h2>
            <Link to="/marketplace" className="text-sm font-semibold text-primary hover:underline">View All</Link>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {['Fashion', 'Electronics', 'Home & Living', 'Beauty', 'Phones', 'Auto Parts', 'Agriculture', 'Services'].map((cat, i) => (
              <Link
                key={cat}
                to={`/marketplace?category=${cat.toLowerCase().replace(' ', '-')}`}
                className="group relative h-48 overflow-hidden rounded-2xl bg-gray-100"
              >
                <img
                  src={`https://picsum.photos/seed/${cat}/400/400`}
                  alt={cat}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-lg font-bold text-white">{cat}</h3>
                  <p className="text-xs text-white/80">350+ Items</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
