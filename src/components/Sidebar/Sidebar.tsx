import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Home, Wind, Tv, ShieldAlert, Blender, type LucideIcon } from 'lucide-react';

interface SidebarProps {
  isSidebarOpen: boolean;
  setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

interface CategoryItem {
  name: string;
  path: string;
  icon: LucideIcon;
  badge?: string; // Optional badge to make it look hyper-premium
}

const Sidebar: React.FC<SidebarProps> = ({ 
  isSidebarOpen, 
  setIsSidebarOpen, 
  isMobileMenuOpen, 
  setIsMobileMenuOpen 
}) => {
  const location = useLocation();

  const categories: CategoryItem[] = [
    { name: 'All Products', path: '/', icon: Home },
    { name: 'Cooling Fans', path: '/fans', icon: Wind, badge: 'New' },
    { name: 'Air Conditioners', path: '/ac', icon: Tv },
    { name: 'Mixer Grinders', path: '/mixers', icon: Blender },
    { name: 'Washing Machines', path: '/washing-machines', icon: ShieldAlert },
  ];

  return (
    <>
      {/* --- DESKTOP SIDEBAR --- */}
      <aside 
        className={`hidden h-full border-r border-slate-200/60 bg-white/70 backdrop-blur-xl transition-all duration-300 ease-in-out md:flex md:flex-col ${
          isSidebarOpen ? 'w-64' : 'w-20'
        }`}
      >
        {/* Header/Collapse Controller Row */}
        <div className={`flex items-center p-4 ${isSidebarOpen ? 'justify-between' : 'justify-center'}`}>
          {isSidebarOpen && (
            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-slate-400">
              Categories
            </span>
          )}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200/60 bg-white text-slate-500 shadow-sm transition-all hover:bg-slate-50 hover:text-slate-800 active:scale-95"
          >
            {isSidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
          </button>
        </div>

        {/* Navigation Items Link Loop */}
        <nav className="flex-1 space-y-1.5 px-3">
          {categories.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`group relative flex items-center justify-between rounded-xl px-3.5 py-3 font-semibold transition-all duration-200 active:scale-[0.99] ${
                  isActive 
                    ? 'bg-slate-950 text-white shadow-md shadow-slate-950/10' 
                    : 'text-slate-600 hover:bg-slate-100/70 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon 
                    size={20} 
                    className={`transition-transform duration-200 group-hover:scale-105 ${
                      isActive ? 'text-indigo-400' : 'text-slate-400 group-hover:text-slate-600'
                    }`} 
                  />
                  {isSidebarOpen && <span className="truncate text-sm tracking-tight">{item.name}</span>}
                </div>

                {/* Optional Smart Badge */}
                {isSidebarOpen && item.badge && !isActive && (
                  <span className="rounded-md bg-linear-to-r from-indigo-500 to-pink-500 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white shadow-sm">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* --- MOBILE DRAWER LAYOUT --- */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-30 bg-slate-900/20 backdrop-blur-sm md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      <aside 
        className={`fixed bottom-0 top-16 z-30 w-64 border-r border-slate-200/60 bg-white/95 p-4 shadow-2xl backdrop-blur-xl transition-transform duration-300 ease-in-out md:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <span className="block mb-4 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400 px-2">
          Product Lineup
        </span>
        <nav className="space-y-1.5">
          {categories.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center justify-between rounded-xl px-4 py-3 font-semibold ${
                  isActive 
                    ? 'bg-slate-950 text-white shadow-lg' 
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={20} className={isActive ? 'text-indigo-400' : 'text-slate-400'} />
                  <span className="text-sm tracking-tight">{item.name}</span>
                </div>
                {item.badge && !isActive && (
                  <span className="rounded-md bg-linear-to-r from-indigo-500 to-pink-500 px-1.5 py-0.5 text-[9px] font-bold uppercase text-white">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;