import React from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Calendar, 
  Wallet, 
  GraduationCap, 
  Heart, 
  Settings as SettingsIcon,
  Bell,
  Zap,
  ChevronRight,
  Menu,
  X,
  Search
} from 'lucide-react';
import { cn } from '../lib/utils';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'planner', label: 'Smart Planner', icon: Calendar },
  { id: 'finance', label: 'Finance Manager', icon: Wallet },
  { id: 'study', label: 'Study Planner', icon: GraduationCap },
  { id: 'health', label: 'Health & Habit', icon: Heart },
  { id: 'settings', label: 'Settings', icon: SettingsIcon },
];

export default function Layout({ children, activeTab, setActiveTab }: LayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-background text-on-background font-sans overflow-x-hidden">
      {/* Top App Bar */}
      <header className="fixed top-0 w-full z-50 bg-surface-container border-b border-white/10 h-16 px-4 md:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div 
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20"
          >
            <Zap size={18} fill="currentColor" />
          </motion.div>
          <h1 className="text-lg font-bold tracking-tight text-on-background">
            Nexus <span className="text-primary">Curator</span>
          </h1>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <div className="hidden md:flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={14} />
              <input 
                type="text" 
                placeholder="Search resources..." 
                className="bg-surface-container-highest/30 border border-white/5 rounded-lg px-9 py-1.5 text-xs text-on-surface-variant focus:outline-none focus:border-primary/50 transition-all w-48"
              />
            </div>
            <div className="h-4 w-[1px] bg-white/10" />
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Connected</span>
            </div>
          </div>

          <button className="relative p-2 text-on-surface-variant hover:text-on-background transition-colors">
            <Bell size={18} />
            <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-tertiary rounded-full"></span>
          </button>

          <div className="flex items-center gap-3 pl-2 border-l border-white/10">
            <div className="hidden sm:block text-right">
              <p className="text-[10px] font-bold text-on-background uppercase tracking-tight">Alex Sterling</p>
              <p className="text-[8px] text-on-surface-variant uppercase font-medium">Director</p>
            </div>
            <div className="w-8 h-8 rounded-full overflow-hidden border border-white/10 cursor-pointer">
              <img 
                src="https://picsum.photos/seed/curator/100/100" 
                alt="Profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <button 
            className="md:hidden p-2 text-on-surface-variant"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Navigation Drawer (Desktop) */}
      <aside className="hidden md:flex flex-col w-60 h-screen fixed left-0 top-0 pt-24 bg-surface-container-low border-r border-white/10 z-40">
        <div className="px-6 mb-8 mt-4">
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-surface-container border border-white/5">
            <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
            <div>
              <p className="text-xs font-bold text-on-background uppercase tracking-widest leading-none">Intelligence</p>
              <p className="text-[10px] text-on-surface-variant font-medium mt-1">Nexus OS Active</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group font-medium text-sm",
                  isActive 
                    ? "bg-primary/10 text-primary border border-primary/20"
                    : "text-on-surface-variant hover:text-on-background hover:bg-surface-container-highest/50"
                )}
              >
                <Icon size={18} className={cn(isActive ? "text-primary" : "text-on-surface-variant group-hover:text-on-background transition-colors")} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-6 mt-auto border-t border-white/10">
          <div className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">
            Nexus Digital v4.2.0
          </div>
        </div>
      </aside>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed inset-0 z-[60] pt-24 px-6 bg-background/95 backdrop-blur-2xl md:hidden"
        >
          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center gap-4 px-6 py-4 rounded-xl transition-all duration-300 text-lg font-semibold",
                    isActive 
                      ? "bg-primary/10 text-primary border border-primary/20"
                      : "text-on-surface-variant"
                  )}
                >
                  <Icon size={24} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </motion.div>
      )}

      {/* Main Content Area */}
      <main className="md:pl-60 pt-20 min-h-screen">
        <div className="max-w-7xl mx-auto p-6 md:p-10">
          {children}
        </div>
      </main>

      {/* Fixed UI Elements */}
      <div className="fixed bottom-8 right-8 z-[100]">
        <motion.button 
          whileHover={{ scale: 1.05, rotate: 5 }}
          whileTap={{ scale: 0.95 }}
          className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary-dim text-background shadow-2xl flex items-center justify-center ambient-shadow hover:shadow-primary/40 transition-shadow"
        >
          <Zap size={32} fill="currentColor" />
        </motion.button>
      </div>
    </div>
  );
}
