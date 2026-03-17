import React from 'react';
import { STAT_NAMES_TH } from '../constants';

const StatBar = ({ label, value, color }) => {
  const percentage = (value / 255) * 100;
  return (
    <div className="mb-6">
      <div className="flex justify-between text-xs font-bold text-slate-500 uppercase mb-2 px-1 tracking-wider">
        <span>{STAT_NAMES_TH[label.toLowerCase()] || label}</span>
        <span className="text-slate-800 font-black">{value}</span>
      </div>
      <div className="w-full bg-slate-100/50 rounded-full h-2.5 shadow-inner p-0.5">
        <div 
          className="h-full rounded-full transition-all duration-1000 ease-out shadow-sm relative overflow-hidden"
          style={{ width: `${percentage}%`, backgroundColor: color }}
        >
            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default StatBar;