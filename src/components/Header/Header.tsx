import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Bell, User, LogOut, Settings, ChevronDown, Sparkles } from 'lucide-react';

interface HeaderProps {
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Header: React.FC<HeaderProps> = ({ isMobileMenuOpen, setIsMobileMenuOpen }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  return (
    /* --- FULL-WIDTH CONTAINER WITH BLUR AND CLEAN BOTTOM BORDER --- */
    <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-slate-200/60 bg-white/70 px-4 shadow-[0_2px_20px_rgba(0,0,0,0.02)] backdrop-blur-xl transition-all duration-300 sm:px-6 hover:bg-white/80">

      {/* --- LEFT: LOGO & PREMIUM BRANDING --- */}
      <div className="flex items-center gap-3">
        {/* Mobile Menu Toggle */}
        <button
          className="rounded-xl p-2 text-slate-500 transition-colors hover:bg-slate-100/80 md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Logo and Brand */}
        <Link to="/" className="flex items-center gap-3 group">
          {/* Minimalist Tech Logo with Gradient & Pulse Effect */}
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-tr from-indigo-600 via-violet-500 to-pink-500 text-white shadow-lg shadow-indigo-500/20 transition-all duration-300 group-hover:scale-105 group-hover:rotate-3">
            <Sparkles size={18} className="animate-pulse" />
            {/* Subtle ambient glow behind logo */}
            <div className="absolute inset-0 -z-10 rounded-xl bg-linear-to-tr from-indigo-600 to-pink-500 opacity-50 blur-md transition-opacity group-hover:opacity-80" />
          </div>

          {/* Typography */}
          <div className="flex flex-col">
            <span className="text-base font-black tracking-tight text-slate-900 sm:text-lg">
              Kesavan <span className="bg-linear-to-r from-indigo-600 via-violet-600 to-pink-500 bg-clip-text text-transparent">Products</span>
            </span>
          </div>
        </Link>
      </div>

      {/* --- RIGHT: INTERACTIVE CONTROL PANEL --- */}
      <div className="flex items-center gap-2 sm:gap-3">

        {/* Premium Notification Bell */}
        <button className="relative rounded-xl p-2 text-slate-400 transition-all duration-200 hover:bg-slate-100/80 hover:text-slate-800">
          <Bell size={19} />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-pink-500 ring-2 ring-white animate-pulse" />
        </button>


        <div className="h-5 w-px bg-slate-200 mx-1 hidden sm:block" />

        {/* --- USER ACCOUNT AREA --- */}
        {!isLoggedIn ? (
          <button
            onClick={() => setIsLoggedIn(true)}
            className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-800 transition-all hover:bg-slate-200 active:scale-95"
          >
            Sign In
          </button>
        ) : (
          /* User Dropdown Profile Container */
          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-2 rounded-xl border border-slate-100 bg-slate-50/50 p-1 pr-2.5 transition-all duration-200 hover:bg-slate-100/80 hover:border-slate-200"
            >
              {/* Custom Monogram Avatar */}
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-indigo-500 to-purple-600 text-[11px] font-bold text-white shadow-sm">
                KK
              </div>

              <div className="hidden flex-col items-start text-left md:flex">
                <span className="text-xs font-bold text-slate-800 leading-tight">Admin Account</span>
                <span className="text-[10px] font-semibold text-slate-400">Owner</span>
              </div>
              <ChevronDown size={13} className={`text-slate-400 transition-transform duration-200 hidden md:block ${isProfileOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* --- DROPDOWN CARD --- */}
            {isProfileOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setIsProfileOpen(false)} />

                <div className="absolute right-0 mt-2.5 w-56 origin-top-right rounded-2xl border border-slate-100 bg-white p-1.5 shadow-[0_10px_40px_rgba(0,0,0,0.06)] ring-1 ring-slate-900/5 z-20">
                  <div className="px-3 py-2.5 bg-slate-50 rounded-xl mb-1.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Workspace</p>
                    <p className="text-sm font-bold text-slate-800 truncate">Kesavan@gmail.com</p>
                  </div>

                  <button className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900">
                    <User size={15} className="text-slate-400" />
                    My Profile
                  </button>

                  <button className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900">
                    <Settings size={15} className="text-slate-400" />
                    Settings
                  </button>

                  <div className="my-1 border-t border-slate-100" />

                  <button
                    onClick={() => { setIsProfileOpen(false); setIsLoggedIn(false); }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-bold text-rose-600 transition-colors hover:bg-rose-50"
                  >
                    <LogOut size={15} />
                    Log Out
                  </button>
                </div>
              </>
            )}
          </div>
        )}

      </div>
    </header>
  );
};

export default Header;