import React from 'react';
import { Sparkles, ArrowUpRight, Flame } from 'lucide-react';

const Dashboard: React.FC = () => {
  // Hardcoded preview collection
  const featured = [
    { id: 1, name: 'Turbo Breeze 360 Fan', price: '₹4,499', cat: 'Cooling Fans', tag: 'Best Seller', img: '💨' },
    { id: 2, name: 'Inverter EcoSmart AC', price: '₹38,999', cat: 'Air Conditioners', tag: '5-Star Energy', img: '❄️' },
    { id: 3, name: 'HyperBliss 1000W Mixer', price: '₹6,299', cat: 'Mixer Grinders', tag: 'Heavy Duty', img: '⚡' },
  ];

  return (
    <div className="space-y-8 p-6 max-w-7xl mx-auto">
      {/* Hero Accent Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-indigo-600 via-violet-600 to-pink-500 p-8 text-white shadow-xl shadow-indigo-500/10">
        <div className="relative z-10 max-w-lg space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold tracking-wide backdrop-blur-md">
            <Sparkles size={12} /> Next-Gen Appliances
          </span>
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">Upgrade Your Living Space</h1>
          <p className="text-sm font-medium text-indigo-100">
            Explore premium home electronics from Kesavan Products designed for high efficiency and reliability.
          </p>
        </div>
        <div className="absolute -right-10 -bottom-10 opacity-10 text-9xl select-none font-black">KESAVAN</div>
      </div>

      {/* Featured Grid Section */}
      <div>
        <div className="mb-5 flex items-center gap-2">
          <Flame className="text-pink-500" size={20} />
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Trending Collections</h2>
        </div>
        
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <div key={product.id} className="group relative rounded-2xl border border-slate-200/60 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-indigo-500/10">
              <div className="mb-4 flex h-48 items-center justify-center rounded-xl bg-slate-50 text-5xl transition-transform group-hover:scale-105">
                {product.img}
              </div>
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">{product.cat}</span>
                <h3 className="font-bold text-slate-800 line-clamp-1 group-hover:text-indigo-600 transition-colors">{product.name}</h3>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-lg font-black text-slate-900">{product.price}</span>
                  <button className="flex h-9 items-center gap-1 rounded-xl bg-slate-950 px-3 text-xs font-bold text-white transition-colors hover:bg-indigo-600">
                    View Product <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;