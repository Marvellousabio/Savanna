import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { 
  BarChart3, Users, ShoppingBag, CreditCard, ArrowUpRight, 
  ArrowDownRight, Plus, Package, Clock, ShieldCheck, Settings, 
  MessageSquare, LayoutGrid
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const data = [
  { name: 'Jan', sales: 4000, revenue: 2400 },
  { name: 'Feb', sales: 3000, revenue: 1398 },
  { name: 'Mar', sales: 2000, revenue: 9800 },
  { name: 'Apr', sales: 2780, revenue: 3908 },
  { name: 'May', sales: 1890, revenue: 4800 },
  { name: 'Jun', sales: 2390, revenue: 3800 },
  { name: 'Jul', sales: 3490, revenue: 4300 },
];

const dashboardStats = [
  { label: 'Total Revenue', value: 'NGN 2.4M', change: '+12.5%', icon: CreditCard, color: 'text-green-500' },
  { label: 'Pending Orders', value: '18', change: '+2', icon: ShoppingBag, color: 'text-blue-500' },
  { label: 'Escrow Funds', value: 'NGN 450K', change: '-5.2%', icon: ShieldCheck, color: 'text-amber-500' },
  { label: 'Released Payouts', value: 'NGN 1.8M', change: '+18.3%', icon: Package, color: 'text-purple-500' },
];

const VendorDashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-savanna-surface">
      {/* Sidebar - Desktop Overlay style */}
      <div className="flex">
        <aside className="hidden w-64 border-r border-savanna-border bg-white p-6 lg:block min-h-[calc(100vh-80px)]">
          <div className="space-y-8">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-savanna-secondary mb-4">Management</h3>
              <nav className="space-y-1">
                {[
                  { icon: LayoutGrid, label: 'Dashboard', active: true },
                  { icon: Package, label: 'Products' },
                  { icon: ShoppingBag, label: 'Orders' },
                  { icon: MessageSquare, label: 'Messages' },
                  { icon: BarChart3, label: 'Analytics' },
                ].map((item) => (
                  <button key={item.label} className={cn(
                    "flex w-full items-center space-x-3 px-3 py-2 text-sm font-bold rounded-xl transition-all",
                    item.active ? "bg-primary text-white shadow-md shadow-primary/20" : "text-savanna-secondary hover:bg-savanna-surface hover:text-savanna-dark"
                  )}>
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </nav>
            </div>
            
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-savanna-secondary mb-4">Settings</h3>
              <nav className="space-y-1">
                {[
                  { icon: Settings, label: 'Store Profile' },
                  { icon: CreditCard, label: 'Payout Details' },
                ].map((item) => (
                  <button key={item.label} className="flex w-full items-center space-x-3 px-3 py-2 text-sm font-bold text-savanna-secondary rounded-xl hover:bg-savanna-surface hover:text-savanna-dark transition-all">
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>
        </aside>

        <main className="flex-1 p-8">
          <header className="flex items-center justify-between mb-10">
            <div>
              <h1 className="text-2xl font-extrabold text-savanna-dark">Commercial Dashboard</h1>
              <p className="text-sm text-savanna-secondary">Welcome back, Olu's Bespoke. Here's what's happening today.</p>
            </div>
            <div className="flex space-x-4">
              <button className="flex items-center space-x-2 rounded-xl border border-savanna-border bg-white px-4 py-2 text-sm font-bold text-savanna-dark hover:bg-savanna-surface transition-all">
                <Clock className="h-4 w-4" />
                <span>Last 30 Days</span>
              </button>
              <button className="flex items-center space-x-2 rounded-xl bg-primary px-6 py-2 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-green-700 transition-all active:scale-95">
                <Plus className="h-4 w-4" />
                <span>New Product</span>
              </button>
            </div>
          </header>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-10">
            {dashboardStats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-savanna-border bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={cn("rounded-xl border border-savanna-border p-2 bg-savanna-surface", stat.color)}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <div className={cn(
                    "flex items-center space-x-1 text-xs font-bold px-2 py-1 rounded-full",
                    stat.change.startsWith('+') ? "text-green-600 bg-green-50" : "text-red-600 bg-red-50"
                  )}>
                    {stat.change.startsWith('+') ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                    <span>{stat.change}</span>
                  </div>
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-savanna-secondary">{stat.label}</p>
                <p className="mt-1 text-2xl font-extrabold text-savanna-dark">{stat.value}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 mb-10">
            {/* Main Chart */}
            <div className="lg:col-span-2 rounded-2xl border border-savanna-border bg-white p-8 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-bold text-savanna-dark">Revenue Overview</h3>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <div className="h-3 w-3 rounded-full bg-primary" />
                    <span className="text-xs font-bold text-savanna-secondary uppercase">Revenue</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="h-3 w-3 rounded-full bg-accent" />
                    <span className="text-xs font-bold text-savanna-secondary uppercase">Sales</span>
                  </div>
                </div>
              </div>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600, fill: '#6B7280' }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600, fill: '#6B7280' }} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                      cursor={{ fill: '#F9FAFB' }}
                    />
                    <Bar dataKey="revenue" fill="#16A34A" radius={[4, 4, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recent Orders Side Card */}
            <div className="rounded-2xl border border-savanna-border bg-white p-8 shadow-sm">
              <h3 className="text-lg font-bold text-savanna-dark mb-6">Recent Orders</h3>
              <div className="space-y-6">
                {[
                  { id: '#ORD-9021', user: 'Chidinma A.', amount: '45,000', status: 'In Escrow', date: '2h ago' },
                  { id: '#ORD-8945', user: 'Kofi B.', amount: '12,500', status: 'Released', date: '5h ago' },
                  { id: '#ORD-8812', user: 'Emeka J.', amount: '65,000', status: 'Awaiting Confirmation', date: '1d ago' },
                  { id: '#ORD-8790', user: 'Sanni M.', amount: '2,400', status: 'Released', date: '2d ago' },
                ].map((order, i) => (
                  <div key={i} className="flex items-center justify-between group cursor-pointer hover:bg-savanna-surface -mx-4 px-4 py-2 rounded-xl transition-all">
                    <div className="flex items-center space-x-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-savanna-surface font-bold text-primary group-hover:bg-white">
                        {order.user[0]}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-savanna-dark">{order.user}</p>
                        <p className="text-[10px] text-savanna-secondary font-bold uppercase tracking-widest">{order.id}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-black text-savanna-dark">NGN {order.amount}</p>
                      <p className={cn(
                        "text-[10px] font-bold uppercase tracking-widest",
                        order.status === 'In Escrow' ? "text-amber-500" : order.status === 'Released' ? "text-green-500" : "text-blue-500"
                      )}>{order.status}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-8 w-full rounded-xl border border-savanna-border py-3 text-xs font-bold text-savanna-dark hover:bg-savanna-surface transition-all">
                View All Orders
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default VendorDashboard;
