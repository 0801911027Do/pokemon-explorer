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
