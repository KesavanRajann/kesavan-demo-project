import React from 'react';
import { Tv, Cpu } from 'lucide-react';

const AcPage: React.FC = () => {
  const acs = [
    { id: 201, name: 'ArcticShield 1.5 Ton AC', price: '₹36,499', info: 'Copper Condenser | 3-Star' },
    { id: 202, name: 'FrostWave Twin-Inverter AC', price: '₹44,999', info: 'Wi-Fi Smart Control | 5-Star' },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600 shadow-sm">
          <Tv size={22} />
        </div>
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Air Conditioners</h1>
          <p className="text-xs font-semibold text-slate-400">Intelligent smart cooling systems</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {acs.map((ac) => (
          <div key={ac.id} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm flex flex-col justify-between gap-4">
            <div className="flex h-44 items-center justify-center rounded-xl bg-slate-50 text-4xl">❄️</div>
            <div className="space-y-1">
              <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-cyan-600">
                <Cpu size={12} /> Smart Inverter Technology
              </div>
              <h3 className="font-bold text-slate-800 text-base">{ac.name}</h3>
              <p className="text-xs font-medium text-slate-400">{ac.info}</p>
            </div>
            <div className="flex items-center justify-between border-t border-slate-50 pt-3">
              <span className="text-xl font-black text-slate-900">{ac.price}</span>
              <button className="rounded-xl bg-slate-950 px-4 py-2 text-xs font-bold text-white hover:bg-cyan-600 transition-colors">Book Installation</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AcPage;