import React from 'react';
import { Blender } from 'lucide-react';

const MixersPage: React.FC = () => {
  const mixers = [
    { id: 301, name: 'NutriBlend Max 750W', price: '₹4,199', jars: '3 Stainless Steel Jars' },
    { id: 302, name: 'Supreme Grinder 1000W', price: '₹6,499', jars: '4 Jars with Juicer Extractor' },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 shadow-sm">
          <Blender size={22} />
        </div>
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Mixer Grinders</h1>
          <p className="text-xs font-semibold text-slate-400">High torque commercial strength grinding</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {mixers.map((mixer) => (
          <div key={mixer.id} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm space-y-4">
            <div className="flex h-40 items-center justify-center rounded-xl bg-slate-50 text-4xl">⚡</div>
            <div className="space-y-1">
              <h3 className="font-bold text-slate-800">{mixer.name}</h3>
              <p className="text-xs font-medium text-slate-400">{mixer.jars}</p>
            </div>
            <div className="flex items-center justify-between border-t border-slate-50 pt-3">
              <span className="text-lg font-black text-slate-900">{mixer.price}</span>
              <button className="rounded-xl bg-slate-950 px-4 py-2 text-xs font-bold text-white hover:bg-amber-600 transition-colors">Buy Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MixersPage;