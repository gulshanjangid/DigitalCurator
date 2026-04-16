import React from 'react';
import { motion } from 'motion/react';
import { 
  Wallet, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  ShoppingBag,
  Briefcase,
  Utensils,
  Plus,
  Sparkles
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function Finance() {
  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-700">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold tracking-tight text-on-background">
            Financial Orchestration
          </h2>
          <p className="text-on-surface-variant text-sm font-medium">
            Assets trending <span className="text-secondary font-bold">+12.4%</span> above forecast.
          </p>
        </div>
        <button className="bg-primary text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-lg shadow-primary/20 hover:bg-primary-dim active:scale-95 transition-all text-sm">
          <Plus size={18} strokeWidth={2.5} />
          <span>New Transaction</span>
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Liquidity Card */}
        <section className="md:col-span-12 lg:col-span-4 bg-surface-container rounded-2xl p-8 flex flex-col justify-between min-h-[320px] relative overflow-hidden group border border-white/10">
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-700" />
          
          <div className="relative z-10 space-y-10">
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Total Liquidity</span>
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Wallet size={20} />
              </div>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-4xl font-bold text-on-background tabular-nums tracking-tight">$142,500.80</h3>
              <div className="flex items-center gap-2 text-secondary text-xs font-bold">
                <TrendingUp size={14} />
                <span>+4.2% since last check</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex gap-3">
            <div className="flex-1 bg-background/40 p-4 rounded-xl border border-white/5">
              <p className="text-[9px] text-on-surface-variant uppercase font-bold tracking-widest mb-1">Income</p>
              <p className="text-lg font-bold">$12,400</p>
            </div>
            <div className="flex-1 bg-background/40 p-4 rounded-xl border border-white/5">
              <p className="text-[9px] text-on-surface-variant uppercase font-bold tracking-widest mb-1">Expenses</p>
              <p className="text-lg font-bold">$4,210</p>
            </div>
          </div>
        </section>

        {/* Velocity Chart */}
        <section className="md:col-span-12 lg:col-span-8 bg-surface-container rounded-2xl p-8 border border-white/10 flex flex-col">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h4 className="text-lg font-bold">Monthly Velocity</h4>
              <p className="text-on-surface-variant text-xs font-medium">Asset accumulation — 6 Month Pulse</p>
            </div>
            <div className="flex bg-surface-container-highest/30 p-1 rounded-lg border border-white/5">
              <button className="px-4 py-1.5 text-[10px] font-bold rounded-md text-on-surface-variant">Weekly</button>
              <button className="px-4 py-1.5 text-[10px] font-bold rounded-md bg-primary text-white shadow-lg">Monthly</button>
            </div>
          </div>

          <div className="flex-1 min-h-[180px] flex items-end justify-between gap-3 px-2">
            {[35, 60, 45, 85, 55, 100, 30].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-3 group">
                <div 
                  className={cn(
                    "w-full rounded-t-lg transition-all duration-700 relative",
                    i === 5 ? "bg-primary shadow-[0_0_20px_#6366f155]" : "bg-surface-container-highest/40 group-hover:bg-primary/20"
                  )} 
                  style={{ height: `${h}%` }}
                />
                <span className={cn(
                  "text-[9px] font-bold uppercase tracking-widest",
                  i === 5 ? "text-primary" : "text-on-surface-variant"
                )}>
                  {['J', 'F', 'M', 'A', 'M', 'J', 'J'][i]}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Curator Flow Insight */}
        <section className="md:col-span-12 lg:col-span-5 bg-surface-container rounded-2xl p-8 relative overflow-hidden border border-white/10">
          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-2 text-tertiary">
              <Sparkles size={18} />
              <h4 className="text-sm font-bold uppercase tracking-widest">Curator Insight</h4>
            </div>
            <p className="text-on-surface text-lg leading-relaxed font-light">
              "Spending in <span className="text-tertiary font-bold">Dining</span> exceeded average by $450. Neural audit suggests consolidating subscriptions to save <span className="text-secondary font-bold">$82</span>/mo."
            </p>
            
            <div className="p-5 bg-background/30 rounded-xl border border-white/5 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-[9px] text-on-surface-variant font-bold uppercase tracking-widest leading-none">Savings Goal: EV Fund</p>
                <div className="text-lg font-bold">$24,500 <span className="text-on-surface-variant text-[10px] font-medium">/ $60k</span></div>
              </div>
              <div className="w-12 h-12 rounded-full border-2 border-surface-container-highest flex items-center justify-center relative">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="24" cy="24" r="22" className="fill-transparent stroke-primary" strokeDasharray="138" strokeDashoffset="80" strokeWidth="2" />
                </svg>
                <span className="absolute text-[9px] font-bold">41%</span>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Flows Ledger */}
        <section className="md:col-span-12 lg:col-span-7 bg-surface-container rounded-2xl p-8 border border-white/10">
          <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
            <h4 className="text-lg font-bold">Recent Flows</h4>
            <button className="text-primary text-xs font-bold hover:underline">View Full Ledger</button>
          </div>
          
          <div className="space-y-3">
            {[
              { icon: <ShoppingBag />, label: 'Apple Store', category: 'Electronics • Today', amount: '-$1,299.00', status: 'Pending', color: 'text-primary' },
              { icon: <Briefcase />, label: 'Stripe Payout', category: 'Service Fee • Yesterday', amount: '+$8,420.00', status: 'Settled', color: 'text-secondary' },
              { icon: <Utensils />, label: 'Nomad Club', category: 'Dining • 2 days ago', amount: '-$156.40', status: 'Settled', color: 'text-tertiary' },
            ].map((tx, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center justify-between p-4 bg-background/20 rounded-xl border border-transparent hover:border-white/5 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-4">
                  <div className={cn("w-10 h-10 rounded-lg bg-surface-container-highest/50 flex items-center justify-center transition-colors group-hover:bg-primary/10", tx.color)}>
                    {React.cloneElement(tx.icon as React.ReactElement, { size: 18 })}
                  </div>
                  <div>
                    <h5 className="font-bold text-sm tracking-tight">{tx.label}</h5>
                    <p className="text-[10px] text-on-surface-variant font-medium">{tx.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={cn("font-bold text-sm tabular-nums", tx.amount.startsWith('-') ? 'text-on-background' : 'text-secondary')}>{tx.amount}</p>
                  <p className="text-[7px] font-bold uppercase tracking-widest text-on-surface-variant">{tx.status}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
