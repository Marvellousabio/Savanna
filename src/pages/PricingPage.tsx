import React from 'react';
import { Check, ShieldCheck, Zap, Globe, MessageSquare, BarChart3, AppWindow } from 'lucide-react';
import { cn } from '../lib/utils';

const PricingPage: React.FC = () => {
  return (
    <div className="bg-savanna-surface pb-32">
      <section className="bg-white py-24 text-center border-b border-savanna-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-savanna-dark sm:text-5xl lg:text-6xl">
            Simple, Transparent <span className="text-primary">Pricing</span>
          </h1>
          <p className="mt-6 text-xl text-savanna-secondary max-w-2xl mx-auto">
            Choose the perfect plan for your business. From individual artisans to multi-national retailers.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {[
            {
              name: 'Starter',
              price: '0',
              desc: 'Perfect for individual sellers and artisans starting their journey.',
              features: ['Basic Storefront', 'Up to 50 active listings', 'Standard Escrow Protection', 'Community Support', 'Basic Analytics'],
              cta: 'Start Selling'
            },
            {
              name: 'Growth',
              price: '15,000',
              featured: true,
              desc: 'Designed for scaling businesses that need advanced tools and priority.',
              features: ['Premium Storefront Theme', 'Unlimited Listings', 'Priority Escrow Processing', 'Advanced Sales Analytics', 'Promotions Manager', 'Live Chat Support'],
              cta: 'Get Started'
            },
            {
              name: 'Enterprise',
              price: 'Custom',
              desc: 'Robust solutions for high-volume retailers and manufacturers.',
              features: ['Custom AI Solutions', 'Dedicated Merchant Manager', 'API Access', 'Bulk Inventory Management', 'Multi-user Admin Accounts', 'Fraud Prevention Suite'],
              cta: 'Contact Sales'
            }
          ].map((plan, i) => (
            <div
              key={plan.name}
              className={cn(
                "relative rounded-3xl p-10 bg-white border h-full flex flex-col transition-all hover:shadow-2xl",
                plan.featured ? "border-primary ring-4 ring-primary/10 shadow-xl" : "border-savanna-border"
              )}
            >
              {plan.featured && (
                <div className="absolute -top-4 right-8 rounded-full bg-primary px-4 py-1 text-xs font-black text-white uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-savanna-dark">{plan.name}</h3>
                <div className="mt-4 flex items-baseline">
                  <span className="text-5xl font-black text-savanna-dark">
                    {plan.price === 'Custom' ? '' : 'NGN'} {plan.price}
                  </span>
                  {plan.price !== 'Custom' && plan.price !== '0' && <span className="ml-2 text-savanna-secondary font-bold">/mo</span>}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-savanna-secondary">{plan.desc}</p>
              </div>

              <div className="mb-12 space-y-4 flex-1">
                {plan.features.map((f) => (
                  <div key={f} className="flex items-start space-x-3 text-sm font-medium text-savanna-dark">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>

              <button className={cn(
                "h-14 w-full rounded-2xl font-bold transition-all active:scale-95",
                plan.featured ? "bg-primary text-white shadow-lg shadow-primary/30" : "bg-savanna-dark text-white hover:bg-gray-800"
              )}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>

      <section className="mt-32 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-savanna-dark p-12 lg:p-20 text-white relative overflow-hidden">
          <div className="relative z-10 lg:w-2/3">
            <h2 className="text-3xl font-extrabold lg:text-5xl">Empower your African business with Savanna AI</h2>
            <p className="mt-6 text-lg text-white/70">Our proprietary AI tools help you generate professional descriptions, predict stock levels, and automate customer support.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <div className="flex items-center space-x-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-widest">
                <Zap className="h-4 w-4 text-accent" />
                <span>Smart Listings</span>
              </div>
              <div className="flex items-center space-x-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-widest">
                <BarChart3 className="h-4 w-4 text-accent" />
                <span>AI Analytics</span>
              </div>
              <div className="flex items-center space-x-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-widest">
                <MessageSquare className="h-4 w-4 text-accent" />
                <span>Auto Replies</span>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 h-full w-1/3 opacity-10 hidden lg:block">
            <AppWindow className="h-full w-full p-12" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;
