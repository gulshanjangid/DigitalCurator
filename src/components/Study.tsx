import React from 'react';
import { motion } from 'motion/react';
import { 
  GraduationCap, 
  Brain, 
  BookOpen, 
  Layers, 
  ChevronRight,
  Sparkles,
  Search,
  CheckCircle2,
  Clock,
  FlaskConical
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function Study() {
  return (
    <div className="space-y-8 animate-in slide-in-from-top-4 duration-700">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/5">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold tracking-tight text-on-background">Study Planner</h2>
          <p className="text-on-surface-variant text-sm font-medium">Knowledge architecture & cognitive flow.</p>
        </div>
        <div className="flex bg-surface-container rounded-lg p-1 border border-white/5">
          <button className="px-5 py-2 text-[10px] font-bold uppercase tracking-widest bg-primary text-white rounded-md shadow-lg">Day</button>
          <button className="px-5 py-2 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Week</button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Course Velocity */}
        <section className="md:col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-surface-container rounded-2xl p-8 space-y-8 border border-white/10">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold">Course Velocity</h3>
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Brain size={18} />
              </div>
            </div>
            
            <div className="space-y-6">
              {[
                { label: 'Quantum Mechanics', progress: 72, color: 'bg-primary' },
                { label: 'Neural Networks', progress: 45, color: 'bg-tertiary' },
                { label: 'Advanced Calculus', progress: 89, color: 'bg-secondary' },
              ].map((course, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant leading-none">{course.label}</span>
                    <span className="text-xs font-bold">{course.progress}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-surface-container-highest/50 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${course.progress}%` }}
                      transition={{ delay: 0.5 + i * 0.1, duration: 1 }}
                      className={cn("h-full rounded-full transition-all", course.color)} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 bg-tertiary/10 rounded-2xl border border-tertiary/20">
             <p className="text-sm font-medium italic text-tertiary leading-relaxed">
              "Peak cognitive retention projected: <span className="font-bold underline">09:00 - 11:30 AM</span>."
            </p>
          </div>
        </section>

        {/* Focus Timeline */}
        <section className="md:col-span-12 lg:col-span-8 bg-surface-container rounded-2xl p-8 border border-white/10">
          <h3 className="text-lg font-bold mb-10">Current Session Flow</h3>

          <div className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-white/10">
            {[
              { 
                time: '09:00 AM', 
                title: 'Quantum Field Theory', 
                subtitle: 'Module 4: Particle Physics', 
                type: 'Deep Focus', 
                icon: <Layers size={18} />,
                active: true 
              },
              { 
                time: '11:30 AM', 
                title: 'Intelligence Optimization', 
                subtitle: 'Mandatory cognitive reset', 
                type: 'Break', 
                icon: <Sparkles size={18} />,
                break: true
              },
              { 
                time: '01:00 PM', 
                title: 'Neural Architecture', 
                subtitle: 'Lab: Transformer Efficiency', 
                type: 'Collab', 
                icon: <FlaskConical size={18} />,
                active: false
              },
            ].map((event, i) => (
              <div key={i} className="relative pl-10 group">
                <div className={cn(
                  "absolute left-0 top-1 w-6 h-6 rounded-full border-[6px] border-surface-container z-10 transition-all",
                  event.active ? "bg-primary shadow-[0_0_15px_#6366f1]" : event.break ? "bg-tertiary" : "bg-surface-container-highest"
                )} />
                
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <span className={cn(
                    "min-w-[80px] text-xs font-bold",
                    event.active ? "text-primary" : "text-on-surface-variant"
                  )}>{event.time}</span>
                  
                  <motion.div 
                    whileHover={{ x: 5 }}
                    className={cn(
                      "flex-1 p-5 rounded-xl border transition-all relative overflow-hidden",
                      event.active ? "bg-surface-container-highest/20 border-primary/30" : event.break ? "bg-background/40 border-tertiary/20" : "bg-background/20 border-white/5"
                    )}
                  >
                    <div className="flex justify-between items-start relative z-10">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <span className={cn("text-on-surface-variant", event.active && "text-primary")}>{event.icon}</span>
                          <h4 className="text-sm font-bold">{event.title}</h4>
                        </div>
                        <p className="text-[10px] text-on-surface-variant font-medium">{event.subtitle}</p>
                      </div>
                      <span className={cn(
                        "px-3 py-1 rounded text-[8px] font-bold uppercase tracking-widest",
                        event.active ? "bg-primary/20 text-primary" : event.break ? "bg-tertiary/20 text-tertiary" : "bg-surface-container-highest text-on-surface-variant"
                      )}>
                        {event.type}
                      </span>
                    </div>
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
