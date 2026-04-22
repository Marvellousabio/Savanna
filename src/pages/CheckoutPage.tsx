import React, { useState } from 'react';
import { ShieldCheck, Truck, CreditCard, ChevronRight, ShoppingBag, MapPin, CheckCircle2, Lock } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const CheckoutPage: React.FC = () => {
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-screen bg-savanna-surface pb-32 pt-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Progress Tracker */}
        <div className="mb-12 flex items-center justify-center space-x-4">
          {[
            { label: 'Cart', icon: ShoppingBag },
            { label: 'Delivery', icon: MapPin },
            { label: 'Payment', icon: CreditCard },
          ].map((s, i) => (
            <React.Fragment key={s.label}>
              <div className="flex flex-col items-center">
                <div className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all",
                  step > i + 1 ? "bg-primary border-primary text-white" : step === i + 1 ? "border-primary text-primary" : "border-savanna-border text-savanna-secondary"
                )}>
                  {step > i + 1 ? <CheckCircle2 className="h-6 w-6" /> : <s.icon className="h-5 w-5" />}
                </div>
                <span className={cn("mt-2 text-[10px] font-bold uppercase tracking-widest", step >= i + 1 ? "text-primary" : "text-savanna-secondary")}>
                  {s.label}
                </span>
              </div>
              {i < 2 && <div className={cn("h-0.5 w-16 mb-4", step > i + 1 ? "bg-primary" : "bg-savanna-border")} />}
            </React.Fragment>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Main Checkout Area */}
          <div className="space-y-8">
            {step === 1 && (
              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <h2 className="text-2xl font-extrabold text-savanna-dark">Review Your Cart</h2>
                <div className="rounded-2xl border border-savanna-border bg-white p-6 divide-y divide-savanna-border">
                  {[
                    { name: 'Premium Leather Agbada', price: '45,000', vendor: 'Royal Stitch', img: 'https://picsum.photos/seed/fashion/100/100' },
                    { name: 'Afrometric Rug - Large', price: '55,000', vendor: 'Interior West', img: 'https://picsum.photos/seed/rug/100/100' }
                  ].map((item) => (
                    <div key={item.name} className="flex py-4 first:pt-0 last:pb-0 gap-4">
                      <img src={item.img} alt={item.name} className="h-20 w-20 rounded-xl object-cover" />
                      <div className="flex-1">
                        <h4 className="text-sm font-bold text-savanna-dark">{item.name}</h4>
                        <p className="text-xs text-savanna-secondary font-medium">Sold by {item.vendor}</p>
                        <p className="mt-2 text-sm font-black text-savanna-dark">NGN {item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button onClick={() => setStep(2)} className="w-full h-14 rounded-2xl bg-savanna-dark text-white font-bold transition-all hover:bg-gray-800 flex items-center justify-center space-x-2">
                  <span>Continue to Delivery</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <h2 className="text-2xl font-extrabold text-savanna-dark">Delivery Address</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-savanna-dark uppercase">First Name</label>
                      <input type="text" className="w-full rounded-xl border border-savanna-border bg-white p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none" defaultValue="Chidinma" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-savanna-dark uppercase">Last Name</label>
                      <input type="text" className="w-full rounded-xl border border-savanna-border bg-white p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none" defaultValue="Adeshola" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-savanna-dark uppercase">Phone Number</label>
                    <input type="text" className="w-full rounded-xl border border-savanna-border bg-white p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none" defaultValue="+234 802 345 6789" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-savanna-dark uppercase">Shipping Address</label>
                    <textarea className="w-full rounded-xl border border-savanna-border bg-white p-3 text-sm focus:ring-1 focus:ring-primary focus:outline-none" rows={3}>12 Adeola Odeku St, Victoria Island, Lagos</textarea>
                  </div>
                </div>
                <div className="flex space-x-4 pt-4">
                  <button onClick={() => setStep(1)} className="flex-1 h-14 rounded-2xl border border-savanna-border font-bold text-savanna-dark hover:bg-white">Back</button>
                  <button onClick={() => setStep(3)} className="flex-2 h-14 rounded-2xl bg-savanna-dark text-white font-bold transition-all hover:bg-gray-800">Continue to Payment</button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <h2 className="text-2xl font-extrabold text-savanna-dark">Secure Escrow Payment</h2>
                <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6 space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center text-white">
                      <ShieldCheck className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-savanna-dark uppercase tracking-tight">Savanna Escrow Active</p>
                      <p className="text-xs text-savanna-secondary">Your funds will be held securely. The vendor only gets paid when you mark the order as delivered.</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <button className="w-full h-16 rounded-2xl border-2 border-savanna-border bg-white flex items-center justify-between px-6 hover:border-primary transition-all group">
                    <div className="flex items-center space-x-4">
                      <div className="h-6 w-10 rounded bg-savanna-surface border border-savanna-border flex items-center justify-center text-[10px] font-black text-primary">CARD</div>
                      <span className="text-sm font-bold text-savanna-dark">Pay with Card / Paystack</span>
                    </div>
                    <div className="h-5 w-5 rounded-full border-2 border-savanna-border group-hover:border-primary group-hover:bg-primary" />
                  </button>
                  <button className="w-full h-16 rounded-2xl border-2 border-savanna-border bg-white flex items-center justify-between px-6 hover:border-primary transition-all group opacity-60">
                    <div className="flex items-center space-x-4">
                      <div className="h-6 w-10 rounded bg-savanna-surface border border-savanna-border flex items-center justify-center text-[10px] font-black text-blue-600">TRANSFER</div>
                      <span className="text-sm font-bold text-savanna-dark text-left">Bank Transfer (Coming Soon)</span>
                    </div>
                    <Lock className="h-4 w-4 text-savanna-secondary" />
                  </button>
                </div>
                
                <div className="pt-6 border-t border-savanna-border">
                  <button className="w-full h-16 rounded-2xl bg-primary text-white font-extrabold shadow-xl shadow-primary/20 hover:bg-green-700 transition-all active:scale-95 text-lg">
                    Pay NGN 104,200
                  </button>
                  <p className="mt-4 text-center flex items-center justify-center space-x-2 text-xs text-savanna-secondary font-bold">
                    <Lock className="h-3 w-3" />
                    <span>SSL Encrypted & PCI DSS Compliant</span>
                  </p>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:pl-8">
            <div className="rounded-2xl border border-savanna-border bg-white p-8 sticky top-32 shadow-sm">
              <h3 className="text-lg font-bold text-savanna-dark mb-6">Order Summary</h3>
              <div className="space-y-4 text-sm font-medium">
                <div className="flex justify-between text-savanna-secondary">
                  <span>Subtotal</span>
                  <span>NGN 100,000</span>
                </div>
                <div className="flex justify-between text-savanna-secondary">
                  <span>Shipping (Lagos)</span>
                  <span>NGN 3,500</span>
                </div>
                <div className="flex justify-between text-savanna-secondary">
                  <span>Escrow Fee</span>
                  <span>NGN 700</span>
                </div>
                <div className="pt-4 border-t border-savanna-border flex justify-between text-lg font-black text-savanna-dark">
                  <span>Total</span>
                  <span>NGN 104,200</span>
                </div>
              </div>

              <div className="mt-8 rounded-xl bg-savanna-surface p-4 space-y-4">
                <div className="flex items-start space-x-3">
                  <ShieldCheck className="h-5 w-5 text-primary flex-shrink-0" />
                  <div>
                    <h4 className="text-xs font-bold text-savanna-dark uppercase">Guaranteed Delivery</h4>
                    <p className="text-[10px] text-savanna-secondary mt-0.5">If you don't receive your items, we refund your payment in full.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Truck className="h-5 w-5 text-primary flex-shrink-0" />
                  <div>
                    <h4 className="text-xs font-bold text-savanna-dark uppercase">Verified Shipping</h4>
                    <p className="text-[10px] text-savanna-secondary mt-0.5">Partnership with Gokada & GIG Logistics for tracking.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
