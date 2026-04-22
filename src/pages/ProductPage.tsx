import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShieldCheck, Truck, ShoppingCart, RefreshCcw, MessageSquare, Heart, Share2, Sparkles, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [activeImg, setActiveImg] = useState(0);
  const [tab, setTab] = useState('description');
  const [quantity, setQuantity] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);

  // Mock product data
  const product = {
    name: "Premium Nigerian Leather Agbada - Midnight Blue",
    price: 65000,
    rating: 4.8,
    reviews: 124,
    category: "Fashion",
    seller: "Olu's Bespoke Lagos",
    sellerRating: 4.9,
    delivery: "2-3 Business Days",
    stock: 12,
    images: [
      'https://picsum.photos/seed/luxury1/800/800',
      'https://picsum.photos/seed/luxury2/800/800',
      'https://picsum.photos/seed/luxury3/800/800',
      'https://picsum.photos/seed/luxury4/800/800',
    ],
    description: "Experience true African luxury with our midnight blue agbada set. Handcrafted using premium Nigerian velvet and silk blends, this set features intricate silver embroidery reflecting traditional Yoruba patterns. Perfect for weddings, ceremonies, and high-profile events."
  };

  const handleGenerateAI = () => {
    setIsGenerating(true);
    // Simulate AI generation
    setTimeout(() => setIsGenerating(false), 2000);
  };

  return (
    <div className="bg-savanna-surface pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-xs font-semibold text-savanna-secondary mb-8">
          <Link to="/" className="hover:text-primary">Home</Link>
          <span>/</span>
          <Link to="/marketplace" className="hover:text-primary">Marketplace</Link>
          <span>/</span>
          <Link to="/marketplace?category=fashion" className="hover:text-primary">Fashion</Link>
          <span>/</span>
          <span className="text-savanna-dark font-bold truncate max-w-[150px]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Left: Product Images */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-3xl bg-white border border-savanna-border relative">
              <img
                src={product.images[activeImg]}
                alt={product.name}
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4">
                <div className="flex items-center space-x-2 rounded-full bg-primary/90 backdrop-blur-sm px-3 py-1.5 text-xs font-bold text-white shadow-lg">
                  <ShieldCheck className="h-4 w-4" />
                  <span>SECURE ESCROW</span>
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={cn(
                    "relative aspect-square w-24 overflow-hidden rounded-xl border-2 transition-all hover:opacity-80 active:scale-95",
                    activeImg === i ? "border-primary opacity-100" : "border-savanna-border opacity-60"
                  )}
                >
                  <img src={img} alt="thumbnail" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center rounded-full bg-savanna-border/50 px-2.5 py-0.5 text-xs font-bold text-savanna-secondary">
                {product.category}
              </span>
              <div className="flex space-x-2">
                <button className="rounded-full bg-white border border-savanna-border p-2 text-savanna-secondary hover:text-savanna-danger transition-colors">
                  <Heart className="h-5 w-5" />
                </button>
                <button className="rounded-full bg-white border border-savanna-border p-2 text-savanna-secondary hover:text-primary transition-colors">
                  <Share2 className="h-5 w-5" />
                </button>
              </div>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold text-savanna-dark leading-tight">
              {product.name}
            </h1>

            <div className="mt-4 flex items-center space-x-4">
              <div className="flex items-center space-x-1 text-accent">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className={cn("h-4 w-4 fill-current", i === 5 && "text-savanna-border")} />
                ))}
                <span className="ml-1 text-sm font-bold text-savanna-dark">{product.rating}</span>
              </div>
              <span className="text-sm text-savanna-secondary font-medium">({product.reviews} verified reviews)</span>
            </div>

            <div className="mt-8 flex items-baseline space-x-2">
              <span className="text-4xl font-extrabold text-savanna-dark">NGN {product.price.toLocaleString()}</span>
              {/* <span className="text-lg text-savanna-secondary line-through">NGN 75,000</span> */}
            </div>

            {/* Seller Info Card */}
            <div className="mt-8 rounded-2xl border border-savanna-border bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="h-12 w-12 overflow-hidden rounded-full border border-savanna-border bg-savanna-surface">
                    <img src="https://picsum.photos/seed/vendor/100/100" alt="Vendor" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-savanna-dark flex items-center">
                      {product.seller}
                      <ShieldCheck className="ml-1 h-3 w-3 text-primary" />
                    </h3>
                    <p className="text-xs text-savanna-secondary">{product.sellerRating} Seller Rating • Verified Vendor</p>
                  </div>
                </div>
                <button className="flex items-center space-x-1 text-xs font-bold text-primary hover:underline">
                  <MessageSquare className="h-4 w-4" />
                  <span>Contact Seller</span>
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-10 space-y-4">
              <div className="flex items-center space-x-4">
                <div className="flex h-14 items-center rounded-2xl border border-savanna-border bg-white px-2">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="h-10 w-10 flex items-center justify-center font-bold text-savanna-secondary hover:text-savanna-dark">-</button>
                  <span className="w-10 text-center font-bold text-savanna-dark">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="h-10 w-10 flex items-center justify-center font-bold text-savanna-secondary hover:text-savanna-dark">+</button>
                </div>
                <button className="flex-1 h-14 rounded-2xl bg-primary px-8 text-sm font-bold text-white shadow-lg transition-all hover:bg-green-700 active:scale-95 flex items-center justify-center space-x-2">
                  <ShoppingCart className="h-5 w-5" />
                  <span>Add to Cart</span>
                </button>
              </div>
              <Link to="/checkout" className="flex h-14 w-full items-center justify-center rounded-2xl bg-savanna-dark px-8 text-sm font-bold text-white transition-all hover:bg-gray-800 active:scale-95">
                Buy Now with Escrow
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-savanna-border pt-8">
              <div className="flex items-start space-x-3">
                <div className="rounded-xl bg-savanna-surface p-2 text-primary">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-savanna-dark">Escrow Protected</p>
                  <p className="text-[10px] leading-tight text-savanna-secondary">Your money stays safe until you confirm delivery.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="rounded-xl bg-savanna-surface p-2 text-primary">
                  <Truck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-savanna-dark">Swift Delivery</p>
                  <p className="text-[10px] leading-tight text-savanna-secondary">Delivered in {product.delivery} with tracking.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="rounded-xl bg-savanna-surface p-2 text-primary">
                  <RefreshCcw className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-savanna-dark">Easy Returns</p>
                  <p className="text-[10px] leading-tight text-savanna-secondary">7-day hassle-free return for any quality issues.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="rounded-xl bg-savanna-surface p-2 text-primary">
                  <AlertCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-savanna-dark">24/7 Dispute Help</p>
                  <p className="text-[10px] leading-tight text-savanna-secondary">Dedicated support to resolve any issues quickly.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-20">
          <div className="flex border-b border-savanna-border">
            {['description', 'specifications', 'reviews'].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={cn(
                  "px-8 py-4 text-sm font-bold uppercase tracking-wider transition-all border-b-2",
                  tab === t ? "border-primary text-primary" : "border-transparent text-savanna-secondary hover:text-savanna-dark"
                )}
              >
                {t}
              </button>
            ))}
          </div>
          
          <div className="mt-8">
            {tab === 'description' && (
              <div className="max-w-3xl space-y-6">
                <div className="flex items-center justify-between rounded-2xl bg-primary/5 border border-primary/20 p-6">
                  <div className="flex items-center space-x-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-savanna-dark">AI-Enhanced Description</p>
                      <p className="text-xs text-savanna-secondary">Optimized for quality and detail by Savanna AI.</p>
                    </div>
                  </div>
                  <button 
                    onClick={handleGenerateAI}
                    disabled={isGenerating}
                    className="rounded-xl border-2 border-primary/20 bg-white px-4 py-2 text-xs font-bold text-primary hover:bg-primary hover:text-white transition-all disabled:opacity-50"
                  >
                    {isGenerating ? 'Regenerating...' : 'Regenerate'}
                  </button>
                </div>
                <p className="text-base leading-relaxed text-savanna-secondary">
                  {product.description}
                </p>
                <ul className="list-disc pl-5 space-y-2 text-sm text-savanna-secondary font-medium">
                  <li>Premium midnight blue velvet blend</li>
                  <li>Hand-stitched silver embroidery</li>
                  <li>Complete 3-piece set: Inner gown, Outer agbada, Trousers</li>
                  <li>Breathable lining for tropical climates</li>
                  <li>Dry clean only recommended</li>
                </ul>
              </div>
            )}
            {tab === 'specifications' && (
              <div className="max-w-xl divide-y divide-savanna-border border rounded-2xl bg-white overflow-hidden">
                {[
                  { label: 'Material', value: 'Egyptian Velvet & Silk' },
                  { label: 'Color', value: 'Midnight Blue / Silver' },
                  { label: 'Size', value: 'Custom Tailored / Regular (M, L, XL)' },
                  { label: 'Origin', value: 'Lagos, Nigeria' },
                  { label: 'Warranty', value: '1 Year Hand-stitch Guarantee' }
                ].map((spec) => (
                  <div key={spec.label} className="flex px-6 py-4">
                    <span className="w-1/3 text-sm font-bold text-savanna-dark">{spec.label}</span>
                    <span className="text-sm text-savanna-secondary">{spec.value}</span>
                  </div>
                ))}
              </div>
            )}
            {tab === 'reviews' && (
              <div className="space-y-8">
                <div className="flex items-center space-x-12 pb-8 border-b border-savanna-border">
                  <div className="text-center">
                    <p className="text-5xl font-extrabold text-savanna-dark">4.8</p>
                    <div className="mt-2 flex text-accent justify-center">
                      {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                    </div>
                    <p className="mt-2 text-xs text-savanna-secondary font-medium">124 Verified Reviews</p>
                  </div>
                  <div className="flex-1 max-w-sm space-y-2">
                    {[5, 4, 3, 2, 1].map((star) => (
                      <div key={star} className="flex items-center space-x-3">
                        <span className="text-xs font-bold text-savanna-dark w-4">{star}</span>
                        <div className="h-2 flex-1 rounded-full bg-savanna-border overflow-hidden">
                          <div className="h-full bg-accent rounded-full" style={{ width: star === 5 ? '85%' : star === 4 ? '10%' : '1.5%' }} />
                        </div>
                        <span className="text-xs text-savanna-secondary w-8 text-right font-medium">{star === 5 ? '85' : star === 4 ? '10' : '1'}%</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-8">
                  {[
                    { user: 'Chidinma A.', rating: 5, date: 'Oct 12, 2023', comment: 'The quality of the embroidery is literally insane. I wore this to my brother’s wedding and I was the talk of the town. Definitely worth every kobo!', verified: true },
                    { user: 'Kofi B.', rating: 5, date: 'Sep 28, 2023', comment: 'Delivery was faster than expected. Usually Accra delivery takes time from Lagos but this was here in 3 days. Beautiful packaging too.', verified: true }
                  ].map((rev, i) => (
                    <div key={i} className="flex space-x-6">
                      <div className="h-12 w-12 rounded-full bg-savanna-surface flex items-center justify-center font-bold text-primary flex-shrink-0 border border-savanna-border">
                        {rev.user[0]}
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-bold text-savanna-dark">{rev.user}</h4>
                          <span className="text-xs text-savanna-secondary">{rev.date}</span>
                        </div>
                        <div className="flex items-center space-x-1 text-accent">
                          {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="h-3 w-3 fill-current" />)}
                          {rev.verified && <span className="ml-2 inline-flex items-center text-[10px] font-bold text-primary italic"><ShieldCheck className="h-3 w-3 mr-0.5" /> Verified Purchase</span>}
                        </div>
                        <p className="text-sm text-savanna-secondary leading-relaxed">{rev.comment}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
