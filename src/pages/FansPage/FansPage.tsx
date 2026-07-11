import React from 'react';
import { Wind, SlidersHorizontal } from 'lucide-react';

const FansPage: React.FC = () => {
  const fans = [
    { id: 101, name: 'AeroStream Pedestal Pro', price: '₹3,899', specs: 'Silent BLDC Motor', rating: '4.8' },
    { id: 102, name: 'Mistral Premium Ceiling Fan', price: '₹5,499', specs: 'Smart Remote Control', rating: '4.9' },
    { id: 103, name: 'BreezeJet High-Speed Wall Fan', price: '₹2,999', specs: 'Wide Angle Oscillation', rating: '4.6' },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Category Intro Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-5 gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 shadow-sm">
            <Wind size={22} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Cooling Fans</h1>
            <p className="text-xs font-semibold text-slate-400">High performance air delivery solutions</p>
          </div>
        </div>
        <button className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50">
          <SlidersHorizontal size={14} /> Filter & Sort
        </button>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {fans.map((fan) => (
          <div key={fan.id} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm space-y-4">
            <div className="flex h-40 items-center justify-center rounded-xl bg-linear-to-br from-indigo-50/40 to-slate-50 text-4xl">💨</div>
            <div className="space-y-1">
              <h3 className="font-bold text-slate-800">{fan.name}</h3>
              <p className="text-xs font-medium text-slate-400">{fan.specs}</p>
            </div>
            <div className="flex items-center justify-between border-t border-slate-50 pt-3">
              <span className="text-lg font-black text-slate-900">{fan.price}</span>
              <button className="rounded-xl bg-slate-950 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-600 transition-colors">Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FansPage;