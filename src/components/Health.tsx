import React from 'react';
import { motion } from 'motion/react';
import { 
  Activity, 
  Moon, 
  Droplet, 
  Zap, 
  Calendar,
  ChevronLeft,
  ChevronRight,
  TrendingDown
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function Health() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold tracking-tight text-on-background">Vitality Core</h2>
          <p className="text-on-surface-variant text-sm font-medium">Recovery at <span className="text-secondary font-bold">84%</span>. System scan stable.</p>
        </div>
        <button className="bg-primary text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 shadow-lg shadow-primary/20 hover:bg-primary-dim active:scale-95 transition-all text-sm group">
          Adjust Schedule
          <Zap size={16} className="group-hover:rotate-12 transition-transform" />
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Habit Matrix */}
        <section className="md:col-span-12 lg:col-span-8 bg-surface-container rounded-2xl p-8 border border-white/10 shadow-sm">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-lg font-bold">Habit Matrix</h3>
              <p className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest mt-1 opacity-70">Current Streak: <span className="text-secondary">12 Days</span></p>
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

          <div className="space-y-6">
            <div className="grid grid-cols-10 gap-x-4 px-2">
              <div className="col-span-3" />
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => (
                <div key={d} className="text-center text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{d}</div>
              ))}
            </div>
            
            {[
              { label: 'Meditation', color: 'bg-primary', icon: <Zap size={14} />, activity: [1, 1, 0, 1, 1, 1, 0] },
              { label: 'Deep Work', color: 'bg-secondary', icon: <Activity size={14} />, activity: [1, 1, 1, 1, 0, 0, 0] },
              { label: 'Hydration', color: 'bg-tertiary', icon: <Droplet size={14} />, activity: [1, 1, 1, 1, 1, 1, 0] },
            ].map((habit, i) => (
              <div key={i} className="grid grid-cols-10 gap-x-4 items-center px-2 group">
                <div className="col-span-3 flex items-center gap-3">
                  <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center bg-background/50 text-indigo-400 border border-white/5 group-hover:bg-primary/10 group-hover:text-primary transition-colors")}>
                    {habit.icon}
                  </div>
                  <span className="text-xs font-bold text-on-surface-variant transition-colors group-hover:text-on-background">{habit.label}</span>
                </div>
                {habit.activity.map((active, idx) => (
                  <div key={idx} className="flex justify-center">
                    <div className={cn(
                      "w-4 h-4 rounded-md transition-all duration-300",
                      active ? habit.color : "bg-surface-container-highest/30 border border-white/5"
                    )} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* Sleep Performance */}
        <section className="md:col-span-6 lg:col-span-4 bg-surface-container rounded-2xl p-8 relative overflow-hidden group border border-white/10">
          <div className="absolute top-6 right-6">
            <Moon className="text-secondary opacity-30 group-hover:opacity-100 transition-opacity" size={24} />
          </div>
          <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-10">Sleep Quality</h3>
          <div className="space-y-1">
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold tracking-tighter">7h 42m</span>
              <span className="text-secondary font-bold text-xs">+12%</span>
            </div>
            <p className="text-on-surface-variant text-[10px] font-semibold uppercase tracking-wider opacity-70">Deep Sleep: 2h 15m (Optimal)</p>
          </div>
          <div className="mt-10 h-24 flex items-end gap-1 px-1">
            {[45, 60, 35, 75, 40, 95, 20].map((h, i) => (
              <motion.div 
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                className={cn(
                  "flex-1 rounded-t-md transition-all",
                  i === 5 ? "bg-secondary" : "bg-secondary/10"
                )}
              />
            ))}
          </div>
        </section>

        {/* Active Minutes */}
        <section className="md:col-span-6 lg:col-span-4 bg-surface-container rounded-2xl p-8 border border-white/10 flex flex-col items-center text-center">
          <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-10 self-start">Engagement</h3>
          
          <div className="relative w-48 h-48 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="96" cy="96" r="80" className="fill-transparent stroke-surface-container-highest/30" strokeWidth="8" />
              <motion.circle 
                cx="96" 
                cy="96" 
                r="80" 
                className="fill-transparent stroke-tertiary" 
                strokeWidth="8"
                strokeLinecap="round"
                initial={{ strokeDasharray: "0, 502" }}
                animate={{ strokeDasharray: `${(42 / 60) * 502}, 502` }}
                transition={{ duration: 1.5 }}
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-4xl font-bold tracking-tight">42</span>
              <span className="text-[9px] font-bold text-on-surface-variant uppercase tracking-widest">Goal: 60m</span>
            </div>
          </div>

          <div className="mt-8 w-full p-4 bg-background/20 rounded-xl border border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap size={16} className="text-tertiary" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">Intense Peak</span>
            </div>
            <span className="text-xs font-bold">142 BPM</span>
          </div>
        </section>

        {/* Intelligence Correlation */}
        <section className="md:col-span-12 lg:col-span-8 bg-surface-container rounded-2xl p-6 border border-white/10 flex flex-col sm:flex-row gap-8 items-center">
          <div className="w-full sm:w-1/3 aspect-[4/3] rounded-xl overflow-hidden shadow-xl border border-white/5 py-0">
            <img 
              src="https://picsum.photos/seed/neural_health/800/600" 
              alt="Neural Visualization" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex-1 space-y-4 pr-4">
            <div className="flex items-center gap-3">
              <div className="px-3 py-1 bg-primary/10 text-primary text-[9px] font-bold uppercase tracking-[0.2em] rounded-md border border-primary/20">AI Narrative</div>
              <div className="h-px flex-1 bg-white/5" />
            </div>
            <h3 className="text-xl font-bold">Neural Load Correlation</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed font-medium">
              System detected a significant cognitive variance following nights with less than <span className="text-on-background font-bold">90 minutes </span> of deep cycle tracking. 
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
