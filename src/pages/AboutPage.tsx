import React from 'react';
import { ShieldCheck, Target, Heart, Handshake, Sprout, Globe } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-white pb-32">
      {/* Hero */}
      <section className="bg-savanna-dark py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold sm:text-6xl">Empowering African Commerce</h1>
          <p className="mt-8 text-xl text-white/70 max-w-2xl mx-auto">
            Savanna is built on the belief that trust is the foundation of economic growth. We connect verified vendors with buyers using secure escrow technology.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-extrabold text-savanna-dark leading-tight">Why We Built Savanna</h2>
              <p className="text-lg text-savanna-secondary leading-relaxed">
                E-commerce in Africa has long faced a "Trust Gap." Buyers were often disappointed by poor quality or missing items, while sellers risked delivery-related losses and delayed payments.
              </p>
              <p className="text-lg text-savanna-secondary leading-relaxed">
                By introducing a secure, local-first escrow system, Savanna eliminates the risk for both parties. We're not just a marketplace; we're a trust protocol for the West African economy.
              </p>
              <div className="flex space-x-6 pt-4">
                <div className="text-center">
                  <p className="text-3xl font-black text-primary">15K+</p>
                  <p className="text-xs font-bold uppercase text-savanna-secondary">Vendors</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-black text-primary">NGN 1.2B</p>
                  <p className="text-xs font-bold uppercase text-savanna-secondary">Secured</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-black text-primary">99.2%</p>
                  <p className="text-xs font-bold uppercase text-savanna-secondary">Satisfaction</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://picsum.photos/seed/story/800/800"
                alt="African commerce"
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -left-8 rounded-2xl bg-primary p-8 text-white shadow-xl max-w-xs transition-transform hover:-translate-y-2">
                <ShieldCheck className="mb-4 h-10 w-10 text-accent" />
                <p className="text-lg font-bold italic">"We verify so you don't have to."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="bg-savanna-surface py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-savanna-dark">The Pillars of Savanna</h2>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              { icon: ShieldCheck, title: 'Zero Risk', desc: 'Buyers pay into escrow. Sellers deliver. We release funds. Everyone wins.' },
              { icon: Target, title: 'Local Growth', desc: 'Focusing on West African SMEs to bring their quality products to the digital world.' },
              { icon: Sprout, title: 'Sustainable Tech', desc: 'Low-bandwidth, mobile-first design optimized for local network conditions.' }
            ].map((pillar, i) => (
              <div key={i} className="rounded-2xl bg-white p-8 border border-savanna-border shadow-sm">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <pillar.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-savanna-dark">{pillar.title}</h3>
                <p className="mt-4 text-savanna-secondary leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
