import React from 'react';
import { ShieldAlert, Users, Store, Gavel, TrendingUp, AlertTriangle, CheckCircle2, ChevronRight, Search } from 'lucide-react';
import { cn } from '../lib/utils';

const AdminDashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-savanna-surface p-8 pb-32 lg:pb-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-savanna-dark">Platform Controls</h1>
            <p className="text-savanna-secondary">Overview of Savanna marketplace health and governance.</p>
          </div>
          <div className="flex items-center space-x-4 bg-white rounded-2xl border border-savanna-border px-4 py-2">
            <Search className="h-5 w-5 text-savanna-secondary" />
            <input type="text" placeholder="Search orders, vendors..." className="bg-transparent border-none focus:ring-0 text-sm w-64" />
          </div>
        </header>

        {/* Admin Stats */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-10">
          {[
            { label: 'Total Volume (GMV)', value: 'NGN 482M', icon: TrendingUp, color: 'text-green-500' },
            { label: 'Active Vendors', value: '4,281', icon: Store, color: 'text-blue-500' },
            { label: 'Total Users', value: '158.4K', icon: Users, color: 'text-purple-500' },
            { label: 'Open Disputes', value: '24', icon: ShieldAlert, color: 'text-red-500' }
          ].map((stat, i) => (
            <div key={i} className="rounded-2xl border border-savanna-border bg-white p-6 shadow-sm">
              <div className={cn("mb-4 inline-block rounded-xl p-2 bg-savanna-surface", stat.color)}>
                <stat.icon className="h-6 w-6" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-savanna-secondary">{stat.label}</p>
              <p className="mt-1 text-2xl font-black text-savanna-dark">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Dispute Center */}
          <div className="rounded-2xl border border-savanna-border bg-white p-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-2">
                <Gavel className="h-6 w-6 text-red-500" />
                <h3 className="text-xl font-bold text-savanna-dark">Urgent Disputes</h3>
              </div>
              <button className="text-sm font-bold text-primary hover:underline">View All</button>
            </div>
            
            <div className="space-y-4">
              {[
                { id: 'DISP-104', type: 'Quality Issue', buyer: 'Adeshola T.', vendor: 'Phone Zone', status: 'High Risk' },
                { id: 'DISP-109', type: 'Non-Delivery', buyer: 'Musa K.', vendor: 'Kitchen Kraft', status: 'Verifying' },
                { id: 'DISP-112', type: 'Partial Order', buyer: 'Obinna J.', vendor: 'Royal Stitch', status: 'Awaiting Seller' }
              ].map((disp, i) => (
                <div key={i} className="flex items-center justify-between rounded-xl border border-savanna-border p-4 hover:bg-savanna-surface transition-all cursor-pointer">
                  <div className="flex items-center space-x-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-50 text-red-500">
                      <AlertTriangle className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-savanna-dark">{disp.type}</p>
                      <p className="text-[10px] text-savanna-secondary uppercase font-black">{disp.id} • {disp.buyer} vs {disp.vendor}</p>
                    </div>
                  </div>
                  <div className="text-right flex items-center space-x-3">
                    <span className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest",
                      disp.status === 'High Risk' ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-600"
                    )}>{disp.status}</span>
                    <ChevronRight className="h-4 w-4 text-savanna-secondary" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pending Approvals */}
          <div className="rounded-2xl border border-savanna-border bg-white p-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-6 w-6 text-green-500" />
                <h3 className="text-xl font-bold text-savanna-dark">Vendor Verifications</h3>
              </div>
              <button className="text-sm font-bold text-primary hover:underline">Review Portal</button>
            </div>
            
            <div className="space-y-4">
              {[
                { name: 'Glow Up Shop', type: 'Beauty', docs: 'Verified', date: 'Just now' },
                { name: 'Northern Farms', type: 'Agric', docs: 'Pending CAC', date: '2h ago' },
                { name: 'Gadget Junkie', type: 'Electronics', docs: 'Verified', date: '3h ago' }
              ].map((vendor, i) => (
                <div key={i} className="flex items-center justify-between rounded-xl border border-savanna-border p-4 hover:bg-savanna-surface transition-all cursor-pointer">
                  <div className="flex items-center space-x-4">
                    <div className="h-10 w-10 rounded-lg bg-savanna-surface flex items-center justify-center font-bold text-primary border border-savanna-border">
                      {vendor.name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-savanna-dark">{vendor.name}</p>
                      <p className="text-[10px] text-savanna-secondary uppercase font-black">{vendor.type} • Submitted {vendor.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="rounded-lg bg-green-50 px-3 py-1 text-[10px] font-bold text-green-600 hover:bg-green-100 uppercase tracking-widest">Approve</button>
                    <button className="rounded-lg bg-red-50 px-3 py-1 text-[10px] font-bold text-red-600 hover:bg-red-100 uppercase tracking-widest">Reject</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Global Payment Timeline/Audit Log */}
        <div className="mt-8 rounded-2xl border border-savanna-border bg-white p-8 overflow-hidden">
          <h3 className="text-xl font-bold text-savanna-dark mb-8">Platform Audit Log</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-savanna-border">
                  <th className="pb-4 text-xs font-bold uppercase tracking-widest text-savanna-secondary">Transaction</th>
                  <th className="pb-4 text-xs font-bold uppercase tracking-widest text-savanna-secondary">Entity</th>
                  <th className="pb-4 text-xs font-bold uppercase tracking-widest text-savanna-secondary">Amount</th>
                  <th className="pb-4 text-xs font-bold uppercase tracking-widest text-savanna-secondary">Action</th>
                  <th className="pb-4 text-xs font-bold uppercase tracking-widest text-savanna-secondary">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-savanna-border">
                {[
                  { id: 'TXN-9092BC', entity: 'Royal Stitch', amount: 'NGN 45,000', action: 'Funds Escrowed', time: '12:45:01' },
                  { id: 'TXN-8821AB', entity: 'TechHub Abuja', amount: 'NGN 1,200,000', action: 'Payout Released', time: '12:30:12' },
                  { id: 'TXN-7645XY', entity: 'System Reserve', amount: 'NGN 4,200', action: 'Commission Applied', time: '12:15:45' }
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-savanna-surface">
                    <td className="py-4 text-sm font-bold text-savanna-dark font-mono">{row.id}</td>
                    <td className="py-4 text-sm text-savanna-secondary">{row.entity}</td>
                    <td className="py-4 text-sm font-black text-savanna-dark">{row.amount}</td>
                    <td className="py-4">
                      <span className={cn(
                        "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest",
                        row.action.includes('Escrowed') ? "bg-amber-100 text-amber-600" : "bg-green-100 text-green-600"
                      )}>{row.action}</span>
                    </td>
                    <td className="py-4 text-xs text-savanna-secondary font-medium">{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
