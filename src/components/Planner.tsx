import React from 'react';
import { motion } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  MoreHorizontal,
  Clock,
  MapPin,
  Users
} from 'lucide-react';
import { cn } from '../lib/utils';

const days = Array.from({ length: 35 }, (_, i) => ({
  day: (i % 31) + 1,
  currentMonth: i >= 6 && i < 30,
  isToday: i === 10,
  hasActivity: [8, 11, 15, 22, 28].includes(i)
}));

export default function Planner() {
  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-700">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold tracking-tight text-on-background">
            Smart Planner
          </h2>
          <p className="text-on-surface-variant text-sm font-medium">Orchestrating 12 active focus modules.</p>
        </div>
        <button className="bg-primary text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-lg shadow-primary/20 active:scale-95 transition-all text-sm">
          <Plus size={18} />
          Create Event
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Interactive Calendar */}
        <section className="lg:col-span-8 bg-surface-container rounded-2xl p-8 border border-white/10 shadow-sm">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-xl font-bold">October 2023</h3>
              <p className="text-on-surface-variant text-xs font-semibold uppercase tracking-wider mt-1 opacity-70">Standard Time Sync</p>
            </div>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-lg border border-white/10 bg-surface-container-highest/20 flex items-center justify-center hover:bg-surface-bright transition-colors">
                <ChevronLeft size={18} />
              </button>
              <button className="w-10 h-10 rounded-lg border border-white/10 bg-surface-container-highest/20 flex items-center justify-center hover:bg-surface-bright transition-colors">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-4 text-center mb-6">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
              <div key={d} className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-3">
            {days.map((d, i) => (
              <div 
                key={i} 
                className={cn(
                  "aspect-square rounded-xl p-3 flex flex-col justify-between transition-all duration-200 relative group cursor-pointer border border-transparent",
                  d.currentMonth ? "bg-surface-container-highest/20 border-white/5 hover:border-primary/30" : "opacity-20",
                  d.isToday && "border-primary bg-primary/5 shadow-[0_0_20px_rgba(99,102,241,0.1)]"
                )}
              >
                <span className={cn(
                  "font-bold text-sm",
                  d.isToday ? "text-primary" : "text-on-surface-variant group-hover:text-on-background"
                )}>
                  {d.day}
                </span>
                
                <div className="flex gap-1">
                  {d.hasActivity && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
                  {d.hasActivity && i % 4 === 0 && <div className="w-1.5 h-1.5 rounded-full bg-secondary" />}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Task List / Today's Detail */}
        <section className="lg:col-span-4 space-y-6">
          <div className="bg-surface-container rounded-2xl p-6 border border-white/10 flex flex-col h-full">
            <div className="flex justify-between items-center mb-8 pb-4 border-b border-white/5">
              <h3 className="text-base font-bold">Selected Flow</h3>
              <button className="text-on-surface-variant hover:text-on-background">
                <MoreHorizontal size={18} />
              </button>
            </div>

            <div className="space-y-6 flex-1">
              {[
                { time: '10:00 AM', title: 'Strategy Alignment', type: 'Critical', color: 'text-tertiary', bg: 'bg-tertiary/20' },
                { time: '02:30 PM', title: 'Product Sprint', type: 'Collaborative', color: 'text-secondary', bg: 'bg-secondary/20' },
                { time: '05:00 PM', title: 'Deep Work Block', type: 'Solo', color: 'text-primary', bg: 'bg-primary/20' },
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-2 relative group"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest flex items-center gap-1.5">
                      <Clock size={12} /> {item.time}
                    </span>
                    <span className={cn("px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-tighter", item.bg, item.color)}>
                      {item.type}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold group-hover:text-primary transition-colors">{item.title}</h4>
                  <div className="flex items-center gap-3 text-[10px] text-on-surface-variant font-semibold">
                    <span className="flex items-center gap-1"><MapPin size={10} /> HQ</span>
                    <span className="flex items-center gap-1"><Users size={10} /> Team</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-auto pt-6 border-t border-white/5">
              <div className="bg-primary/5 p-5 rounded-xl border border-primary/10 relative overflow-hidden group">
                <div className="relative z-10 space-y-1">
                  <p className="text-[9px] font-bold text-primary uppercase tracking-[0.2em]">Next Milestone</p>
                  <h4 className="text-sm font-bold">Release Candidate v2</h4>
                  <p className="text-[10px] text-on-surface-variant font-medium">Integration starts in 48 hours.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
