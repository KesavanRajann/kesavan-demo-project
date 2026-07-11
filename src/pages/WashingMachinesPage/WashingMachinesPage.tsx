import React from 'react';
import { ShieldAlert, Activity } from 'lucide-react';

const WashingMachinesPage: React.FC = () => {
  const units = [
    { id: 401, name: 'HydroClean 7.5kg Front Load', price: '₹28,999', type: 'Fully Automatic' },
    { id: 402, name: 'AquaPulse 8.0kg Top Load', price: '₹18,499', type: 'Smart Drum Pulsator' },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 shadow-sm">
          <ShieldAlert size={22} />
        </div>
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Washing Machines</h1>
          <p className="text-xs font-semibold text-slate-400">Deep clean fabric protection systems</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {units.map((unit) => (
          <div key={unit.id} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm space-y-4">
            <div className="flex h-44 items-center justify-center rounded-xl bg-slate-50 text-4xl">🧼</div>
            <div className="space-y-1">
              <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-rose-500">
                <Activity size={12} /> Eco-Wash Cycle Enabled
              </div>
              <h3 className="font-bold text-slate-800">{unit.name}</h3>
              <p className="text-xs font-medium text-slate-400">{unit.type}</p>
            </div>
            <div className="flex items-center justify-between border-t border-slate-50 pt-3">
              <span className="text-xl font-black text-slate-900">{unit.price}</span>
              <button className="rounded-xl bg-slate-950 px-4 py-2 text-xs font-bold text-white hover:bg-rose-600 transition-colors">Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WashingMachinesPage;