import React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  CloudRain, 
  Search,
  CheckCircle2,
  Clock,
  Sparkles
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* SaaS Style Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold tracking-tight text-on-background">
            Nexus Dashboard
          </h2>
          <p className="text-on-surface-variant text-sm font-medium">
            Welcome back, Alexander. Here's your systems overview for today.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-surface-container rounded-lg border border-white/5 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-secondary"></span>
            <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">All Systems Operational</span>
          </div>
          <button className="bg-primary hover:bg-primary-dim text-white px-5 py-2 rounded-lg font-bold text-sm transition-all shadow-lg shadow-primary/20">
            Generate Insights
          </button>
        </div>
      </header>

      {/* Primary Stats Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Daily Efficiency", value: "84.2%", trend: "+12.4% from yesterday", color: "text-secondary" },
          { label: "Active Focus Units", value: "12 units", trend: "Optimal output detected", color: "text-primary" },
          { label: "System Liquidity", value: "$42,842", trend: "Balanced allocation", color: "text-tertiary" },
        ].map((stat, i) => (
          <div key={i} className="bg-surface-container border border-white/10 p-6 rounded-2xl relative overflow-hidden group hover:border-primary/30 transition-all">
            <div className="relative z-10">
              <p className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">{stat.label}</p>
              <h3 className="text-3xl font-bold text-on-background mb-1">{stat.value}</h3>
              <p className={cn("text-xs font-bold", stat.color)}>{stat.trend}</p>
            </div>
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-all" />
          </div>
        ))}
      </section>

      {/* Main Content Areas */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Main Flow (Sleek List style) */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:col-span-8 bg-surface-container border border-white/10 rounded-2xl p-6"
        >
          <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Clock size={18} className="text-primary" /> Upcoming Flow
            </h3>
            <button className="text-on-surface-variant hover:text-primary transition-colors">
              <ArrowUpRight size={18} />
            </button>
          </div>

          <div className="space-y-2">
            {[
              { time: "20:00", title: "Project Deep Work", sub: "Digital Curator Architecture", tag: "Critical", active: false },
              { time: "21:30", title: "Reflective Study", sub: "Quantum Basics Module 4", tag: "Growth", active: true },
              { time: "23:00", title: "System Snapshot", sub: "Cloud Deployment Sync", tag: "Maintenance", active: false },
            ].map((item, i) => (
              <div 
                key={i} 
                className={cn(
                  "flex items-center gap-6 p-4 rounded-xl transition-all border border-transparent",
                  item.active ? "bg-primary/5 border-primary/20" : "hover:bg-surface-container-highest/30"
                )}
              >
                <span className={cn("text-sm font-bold font-mono min-w-[50px]", item.active ? "text-primary" : "text-on-surface-variant")}>
                  {item.time}
                </span>
                <div className="flex-1">
                  <h4 className="font-bold text-sm">{item.title}</h4>
                  <p className="text-xs text-on-surface-variant font-medium">{item.sub}</p>
                </div>
                <div className={cn(
                  "px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider",
                  item.active ? "bg-primary/20 text-primary" : "bg-surface-container-highest/50 text-on-surface-variant"
                )}>
                  {item.tag}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Intelligence Insight (Bento Block) */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:col-span-4 bg-surface-container border border-white/10 rounded-2xl p-6 flex flex-col justify-between"
        >
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-tertiary">
              <Sparkles size={18} />
              <h3 className="font-bold text-sm uppercase tracking-widest">Growth Pulse</h3>
            </div>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Rescheduling <span className="text-on-background font-bold">Neural Net Research</span> to prime focus window (09:00 AM) resulted in a <span className="text-secondary font-bold">18% retention bump</span> last week.
            </p>
          </div>

          <div className="mt-8">
            <div className="flex bg-surface-container-highest/30 p-1 rounded-lg gap-1 border border-white/5">
              <button className="flex-1 py-2 text-[10px] font-bold uppercase tracking-widest bg-primary text-white rounded-md shadow-lg">Retain</button>
              <button className="flex-1 py-2 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Adjust</button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
