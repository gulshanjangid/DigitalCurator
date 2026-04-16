import React from 'react';
import { Bell, Search, Menu } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="fixed top-0 right-0 left-0 md:left-64 h-16 bg-surface-container/80 backdrop-blur-md border-b border-white/10 z-30 px-4 md:px-8 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button
          className="md:hidden p-2 text-on-surface-variant hover:text-on-background transition-colors"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>

        <div className="hidden sm:flex items-center relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={16} />
          <input
            type="text"
            placeholder="Search..."
            className="bg-surface-container-highest/30 border border-white/5 rounded-lg px-10 py-2 text-sm text-on-surface-variant focus:outline-none focus:border-primary/50 transition-all w-64"
          />
        </div>
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        <button className="relative p-2 text-on-surface-variant hover:text-on-background transition-colors">
          <Bell size={20} />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-primary rounded-full border-2 border-surface-container"></span>
        </button>

        <div className="h-8 w-px bg-white/10 hidden sm:block"></div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block text-right">
            <p className="text-sm font-semibold text-on-background">Alex Sterling</p>
            <p className="text-[10px] text-on-surface-variant font-medium">Administrator</p>
          </div>
          <div className="w-9 h-9 rounded-full border-2 border-primary/20 p-0.5">
            <img
              src="https://picsum.photos/seed/alex/100/100"
              alt="User Avatar"
              className="w-full h-full rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
