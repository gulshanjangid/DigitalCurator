import React from 'react';
import {
  LayoutDashboard,
  Calendar,
  Wallet,
  GraduationCap,
  Heart,
  Settings as SettingsIcon,
  X
} from 'lucide-react';
import { cn } from '../lib/utils';

export const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'planner', label: 'Smart Planner', icon: Calendar },
  { id: 'finance', label: 'Finance Manager', icon: Wallet },
  { id: 'study', label: 'Study Planner', icon: GraduationCap },
  { id: 'health', label: 'Health & Habit', icon: Heart },
  { id: 'settings', label: 'Settings', icon: SettingsIcon },
];

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside className={cn(
        "fixed top-0 left-0 z-50 h-screen w-64 bg-surface-container-low border-r border-white/10 transition-transform duration-300 ease-in-out md:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col h-full">
          {/* Logo / Header */}
          <div className="h-16 flex items-center justify-between px-6 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white">
                <span className="font-bold">N</span>
              </div>
              <span className="font-bold text-lg">Nexus</span>
            </div>
            <button className="md:hidden p-2 text-on-surface-variant" onClick={onClose}>
              <X size={20} />
            </button>
          </div>

          {/* Nav Items */}
          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    if (window.innerWidth < 768) onClose();
                  }}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group font-medium text-sm",
                    isActive
                      ? "bg-primary/10 text-primary border border-primary/20"
                      : "text-on-surface-variant hover:text-on-background hover:bg-surface-container-highest/50"
                  )}
                >
                  <Icon size={18} className={cn(isActive ? "text-primary" : "text-on-surface-variant group-hover:text-on-background")} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-white/10">
            <div className="bg-surface-container p-3 rounded-xl border border-white/5">
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Version</p>
              <p className="text-xs font-medium text-on-background mt-1">4.2.0 Stable</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
