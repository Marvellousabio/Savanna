import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Gavel, AlertCircle, Clock, CheckCircle2, MessageSquare, Paperclip, ShieldAlert, ArrowLeft, Search, Plus } from 'lucide-react';
import { cn } from '../lib/utils';

const DisputePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="min-h-screen bg-savanna-surface pb-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/admin" className="flex items-center space-x-2 text-sm font-bold text-savanna-secondary hover:text-savanna-dark mb-8">
           <ArrowLeft className="h-4 w-4" />
           <span>Return to Dashboard</span>
        </Link>
        
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-4">
           <div>
              <div className="flex items-center space-x-3">
                 <h1 className="text-3xl font-black text-savanna-dark italic">Dispute Case {id || 'DISP-104'}</h1>
                 <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-black text-red-600 uppercase tracking-widest border border-red-200">Critical</span>
              </div>
              <p className="mt-2 text-savanna-secondary font-medium">Issue: Quality mismatch • Order #ORD-9021 • Started 24h ago</p>
           </div>
           <div className="flex space-x-4">
              <button className="rounded-xl border-2 border-savanna-border bg-white px-6 py-3 text-sm font-bold text-savanna-dark hover:bg-savanna-surface transition-all">Reject Claim</button>
              <button className="rounded-xl bg-primary px-8 py-3 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-green-700 transition-all active:scale-95">Release Refund</button>
           </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
           {/* Timeline and Evidence */}
           <div className="lg:col-span-2 space-y-8">
              <div className="rounded-3xl border border-savanna-border bg-white p-8">
                 <h3 className="text-xl font-bold text-savanna-dark mb-8 flex items-center">
                    <Clock className="mr-3 h-6 w-6 text-primary" />
                    Case Timeline
                 </h3>
                 <div className="space-y-12 relative before:absolute before:left-6 before:top-2 before:h-[calc(100%-16px)] before:w-0.5 before:bg-savanna-border">
                    {[
                       { title: 'Dispute Opened', user: 'Chidinma A. (Buyer)', time: 'Oct 21, 14:30', desc: 'Buyer claims the agbada set received has major embroidery defects and is not the "Premium" velvet advertised.', icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50' },
                       { title: 'Seller Response', user: 'Royal Stitch (Vendor)', time: 'Oct 21, 18:20', desc: 'Seller insists the item is authentic but suggests the lighting in buyers photos makes it look different. Sent proof of shipping photos.', icon: MessageSquare, color: 'text-blue-500', bg: 'bg-blue-50' },
                       { title: 'Moderator Reviewing', user: 'Admin System', time: 'Oct 22, 09:00', desc: 'Savanna moderator is currently analyzing the uploaded evidence and verification certificates.', icon: ShieldAlert, color: 'text-amber-500', bg: 'bg-amber-50' }
                    ].map((item, i) => (
                       <div key={i} className="relative pl-16">
                          <div className={cn("absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-2xl border-4 border-white shadow-sm", item.bg, item.color)}>
                             <item.icon className="h-6 w-6" />
                          </div>
                          <div>
                             <div className="flex items-center justify-between">
                                <h4 className="text-lg font-bold text-savanna-dark">{item.title}</h4>
                                <span className="text-xs text-savanna-secondary font-medium">{item.time}</span>
                             </div>
                             <p className="text-sm font-black text-primary mt-0.5">{item.user}</p>
                             <p className="mt-3 text-sm text-savanna-secondary leading-relaxed">{item.desc}</p>
                          </div>
                       </div>
                    ))}
                 </div>
              </div>

              <div className="rounded-3xl border border-savanna-border bg-white p-8">
                 <h3 className="text-xl font-bold text-savanna-dark mb-8 flex items-center">
                    <Paperclip className="mr-3 h-6 w-6 text-primary" />
                    Evidence Attachments
                 </h3>
                 <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {[1, 2, 3].map((n) => (
                       <div key={n} className="group relative aspect-square overflow-hidden rounded-2xl border border-savanna-border cursor-pointer">
                          <img src={`https://picsum.photos/seed/evidence${n}/400/400`} alt="Evidence" className="h-full w-full object-cover transition-transform group-hover:scale-110" referrerPolicy="no-referrer" />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                             <div className="rounded-full bg-white/20 p-2 backdrop-blur-md">
                                <Search className="h-5 w-5 text-white" />
                             </div>
                          </div>
                       </div>
                    ))}
                    <button className="flex aspect-square flex-col items-center justify-center rounded-2xl border-2 border-dashed border-savanna-border bg-savanna-surface text-savanna-secondary hover:border-primary hover:text-primary transition-all">
                       <Plus className="h-6 w-6 mb-2" />
                       <span className="text-xs font-bold">Add Evidence</span>
                    </button>
                 </div>
              </div>
           </div>

           {/* Sidebar Info */}
           <div className="space-y-8">
              <div className="rounded-3xl border border-savanna-border bg-white p-8 shadow-sm">
                 <h3 className="text-lg font-bold text-savanna-dark mb-6">Parties Involved</h3>
                 <div className="space-y-6">
                    <div className="flex items-center space-x-4 p-4 rounded-2xl bg-savanna-surface border border-savanna-border">
                       <div className="h-12 w-12 rounded-xl bg-white flex items-center justify-center font-bold text-primary">CA</div>
                       <div>
                          <p className="text-xs font-black uppercase text-savanna-secondary">Buyer</p>
                          <p className="text-sm font-bold text-savanna-dark">Chidinma Adeshola</p>
                          <p className="text-[10px] text-green-600 font-bold">14 Successful Orders</p>
                       </div>
                    </div>
                    <div className="flex items-center space-x-4 p-4 rounded-2xl bg-savanna-surface border border-savanna-border">
                       <div className="h-12 w-12 rounded-xl bg-white flex items-center justify-center font-bold text-primary">RS</div>
                       <div>
                          <p className="text-xs font-black uppercase text-savanna-secondary">Vendor</p>
                          <p className="text-sm font-bold text-savanna-dark">Royal Stitch Lagos</p>
                          <p className="text-[10px] text-primary font-bold italic">Gold Verified Partner</p>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="rounded-3xl bg-savanna-dark p-8 text-white">
                 <h3 className="text-lg font-bold mb-4 flex items-center">
                    <Gavel className="mr-2 h-5 w-5 text-accent" />
                    Moderator Insight
                 </h3>
                 <p className="text-sm text-white/70 leading-relaxed mb-6 italic">
                    "Initial review suggests a discrepancy in embroidery density compared to listing photos. Wait for seller's macro-shot proof before final refund decision."
                 </p>
                 <div className="space-y-4">
                    <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-white/50">
                       <span>Risk Score</span>
                       <span className="text-accent">Low (2/10)</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                       <div className="h-full bg-accent w-[20%]" />
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default DisputePage;
