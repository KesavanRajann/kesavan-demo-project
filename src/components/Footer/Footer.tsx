import React from 'react';
import { ShieldCheck, Truck, RefreshCw, X } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="z-10 w-full border-t border-slate-200/60 bg-white/80 backdrop-blur-xl">
      
      {/* --- TOP BANNER: TRUST BUILDERS --- */}
      <div className="grid grid-cols-1 border-b border-slate-100 divide-y divide-slate-100 sm:grid-cols-3 sm:divide-y-0 sm:divide-x px-6 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3.5 pb-4 sm:pb-0 sm:justify-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Truck size={20} />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-800">Free Safe Delivery</p>
            <p className="text-xs font-medium text-slate-400">On all heavy appliances</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3.5 py-4 sm:py-0 sm:justify-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-50 text-pink-500">
            <ShieldCheck size={20} />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-800">100% Secure Checkout</p>
            <p className="text-xs font-medium text-slate-400">Protected by bank-grade SSL</p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 pt-4 sm:pt-0 sm:justify-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <RefreshCw size={18} />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-800">Easy Warranties</p>
            <p className="text-xs font-medium text-slate-400">Hassle-free brand coverage</p>
          </div>
        </div>
      </div>

      {/* --- BOTTOM SECTION: LEGAL & SOCIAL --- */}
      <div className="mx-auto max-w-7xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Copyright Details */}
        <div className="flex flex-col items-center sm:items-start gap-1">
          <p className="text-xs font-semibold text-slate-500">
            &copy; {currentYear} <span className="text-slate-800">Kesavan Products</span>. All rights reserved.
          </p>
          <p className="text-[10px] text-slate-400 text-center sm:text-left">
            Designed for next-generation smart homes. Built with reliability.
          </p>
        </div>

        {/* Social Media Links (Using robust SVGs to stop TS errors) */}
        <div className="flex items-center gap-2">
          {/* Instagram */}
          <a href="#" className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-all hover:bg-slate-50 hover:text-indigo-600">
            <svg className="h-4.25 w-4.25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>

          {/* Facebook */}
          <a href="#" className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-all hover:bg-slate-50 hover:text-blue-600">
            <svg className="h-4.25 w-4.25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>

          {/* X (formerly Twitter) */}
          <a href="#" className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-all hover:bg-slate-50 hover:text-slate-900">
            <X size={15} />
          </a>
        </div>

      </div>

    </footer>
  );
};

export default Footer;