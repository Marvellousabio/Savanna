import React from 'react';
import { Mail, Phone, MapPin, MessageCircle, Send, Plus } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <div className="bg-savanna-surface pb-32">
      <section className="bg-white py-24 border-b border-savanna-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
            <div>
              <h1 className="text-4xl font-extrabold text-savanna-dark sm:text-5xl lg:text-6xl italic leading-tight">
                How can we <span className="text-primary underline">help you</span> grow?
              </h1>
              <p className="mt-8 text-xl text-savanna-secondary max-w-lg leading-relaxed">
                Whether you're a buyer needing assistance or a vendor ready to scale, our team is here for you 24/7.
              </p>
              
              <div className="mt-12 space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-savanna-dark">Email Support</h3>
                    <p className="text-savanna-secondary">help@savanna.africa (Response in 1h)</p>
                  </div>
                </div>
                <div className="flex items-start space-x-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-green-500">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-savanna-dark">WhatsApp Business</h3>
                    <p className="text-savanna-secondary">+234 900 SAVANNA (Instant Chat)</p>
                  </div>
                </div>
                <div className="flex items-start space-x-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-500">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-savanna-dark">Operations Office</h3>
                    <p className="text-savanna-secondary">Plot 12, Admiralty Way, Lekki Phase 1, Lagos</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-2xl border border-savanna-border lg:p-12 relative overflow-hidden">
               <div className="absolute top-0 right-0 h-32 w-32 bg-primary/5 rounded-full -mr-16 -mt-16" />
               <h3 className="text-2xl font-bold text-savanna-dark mb-8">Send us a message</h3>
               <form className="space-y-6 relative">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-xs font-bold text-savanna-dark uppercase">Your Name</label>
                       <input type="text" className="w-full rounded-xl border border-savanna-border bg-savanna-surface p-4 text-sm focus:ring-2 focus:ring-primary focus:outline-none transition-all" placeholder="Ada Obi" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-bold text-savanna-dark uppercase">Your Email</label>
                       <input type="email" className="w-full rounded-xl border border-savanna-border bg-savanna-surface p-4 text-sm focus:ring-2 focus:ring-primary focus:outline-none transition-all" placeholder="ada@gmail.com" />
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-xs font-bold text-savanna-dark uppercase">Subject</label>
                    <select className="w-full rounded-xl border border-savanna-border bg-savanna-surface p-4 text-sm focus:ring-2 focus:ring-primary focus:outline-none appearance-none transition-all pointer-events-auto">
                       <option>General Inquiry</option>
                       <option>Merchant Onboarding</option>
                       <option>Order/Escrow Issue</option>
                       <option>Partnership</option>
                    </select>
                 </div>
                 <div className="space-y-2">
                    <label className="text-xs font-bold text-savanna-dark uppercase">Message</label>
                    <textarea rows={4} className="w-full rounded-xl border border-savanna-border bg-savanna-surface p-4 text-sm focus:ring-2 focus:ring-primary focus:outline-none transition-all" placeholder="Tell us more..."></textarea>
                 </div>
                 <button className="w-full h-14 rounded-2xl bg-savanna-dark text-white font-extrabold flex items-center justify-center space-x-2 shadow-xl hover:bg-gray-800 transition-all active:scale-95">
                    <Send className="h-5 w-5" />
                    <span>Send Message</span>
                 </button>
               </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
