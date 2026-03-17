import { THAI_NAMES_BASE } from '../constants';

export const formatName = (name) => name.charAt(0).toUpperCase() + name.slice(1).replace(/-/g, ' ');
export const getImageUrl = (id) => `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

export const getThaiName = (engName) => {
  if (!engName) return '';
  
  if (THAI_NAMES_BASE[engName]) return THAI_NAMES_BASE[engName];

  const baseName = engName.split('-')[0];
  let thaiBase = THAI_NAMES_BASE[baseName] || formatName(baseName);

  if (engName.includes('ho-oh')) return 'โฮโอ';
  if (engName.includes('kommo-o')) return 'จาราแรนกา';

  if (engName === 'zygarde' || engName.includes('zygarde-50')) return `${thaiBase} (ฟอร์ม 50%)`;
  if (engName.includes('zygarde-10')) return `${thaiBase} (ฟอร์ม 10%)`;
  if (engName.includes('zygarde-complete')) return `${thaiBase} (เพอร์เฟกต์ฟอร์ม)`;

  if (engName.includes('-mega-x')) return `เมก้า${thaiBase} X`;
  if (engName.includes('-mega-y')) return `เมก้า${thaiBase} Y`;
  if (engName.includes('-mega')) return `เมก้า${thaiBase}`;
  if (engName.includes('-primal')) return `ต้นกาล${thaiBase}`;
  if (engName.includes('-gmax')) return `เคียวไดแมกซ์${thaiBase}`;
  if (engName.includes('-alola')) return `${thaiBase} (ฟอร์มอโลลา)`;
  if (engName.includes('-galar')) return `${thaiBase} (ฟอร์มกาลาร์)`;
  if (engName.includes('-hisui')) return `${thaiBase} (ฟอร์มฮิซุย)`;
  if (engName.includes('-paldea')) return `${thaiBase} (ฟอร์มพัลเดีย)`;
  if (engName.includes('-therian')) return `ร่างอวตาร${thaiBase}`;
  if (engName.includes('-origin')) return `ร่างดั้งเดิม${thaiBase}`;
  if (engName.includes('-ash')) return `ซาโตชิ${thaiBase}`;

  return thaiBase;
};


3. Components (ส่วนประกอบย่อย)

สร้างไฟล์ src/components/PokeballLoader.jsx

import React from 'react';

const PokeballLoader = () => (
  <div className="flex flex-col items-center justify-center py-32 animate-pulse relative z-10">
    <div className="w-20 h-20 border-[10px] border-slate-100 border-t-red-500 rounded-full animate-spin mb-8 relative shadow-xl">
        <div className="absolute top-1/2 left-0 w-full h-1.5 bg-slate-100 -translate-y-1/2"></div>
        <div className="absolute top-1/2 left-1/2 w-5 h-5 bg-white border-[5px] border-slate-100 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
    </div>
    <p className="font-bold text-slate-400 tracking-widest uppercase text-sm">กำลังเชื่อมต่อฐานข้อมูล...</p>
  </div>
);

export default PokeballLoader;


สร้างไฟล์ src/components/TypeBadge.jsx

import React from 'react';
import { TYPE_COLORS, TYPE_NAMES_TH } from '../constants';

const TypeBadge = ({ type }) => (
  <span 
    className="text-white text-[11px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg inline-block transition-transform hover:scale-110 cursor-default"
    style={{ backgroundColor: TYPE_COLORS[type.toLowerCase()] || '#777' }}
  >
    {TYPE_NAMES_TH[type.toLowerCase()] || type}
  </span>
);

export default TypeBadge;


สร้างไฟล์ src/components/StatBar.jsx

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
