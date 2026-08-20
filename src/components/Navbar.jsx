import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Home, CheckSquare, Users } from 'lucide-react';
import TurkishLira from './TurkishLira';

export default function Navbar({ activeTab, setActiveTab }) {
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { id: 'expenses', label: 'Harcamalar', icon: TurkishLira },
    { id: 'chores', label: 'Ev İşleri', icon: CheckSquare },
    { id: 'roommates', label: 'Ev Arkadaşlarım', icon: Users },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('expenses')}>
            <div className="bg-indigo-600 text-white p-2 rounded-xl shadow-md shadow-indigo-600/30">
              <Home className="h-5 w-5 animate-pulse" />
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent dark:from-indigo-400 dark:to-violet-400">
              EvArkadaşım
            </span>
            <span className="hidden sm:inline-block text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300">
              v1.0
            </span>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400 shadow-sm border border-indigo-100/50 dark:border-indigo-900/50'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden md:inline">{item.label}</span>
                </button>
              );
            })}

            <div className="w-px h-6 bg-slate-200 dark:bg-slate-800 mx-1 sm:mx-2" />

            {/* Dark/Light Toggler */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-all duration-200"
              aria-label="Temayı Değiştir"
            >
              {theme === 'dark' ? (
                <Sun className="h-5 w-5 text-amber-500 hover:rotate-45 transition-transform" />
              ) : (
                <Moon className="h-5 w-5 text-slate-600 hover:-rotate-12 transition-transform" />
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
