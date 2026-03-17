import React from 'react';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { TYPE_COLORS, STAT_NAMES_TH } from '../constants';
import { formatName, getImageUrl, getThaiName } from '../utils/helpers';
import PokemonSearchSelect from '../components/PokemonSearchSelect';
import TypeBadge from '../components/TypeBadge';

const ComparisonPage = ({ compareData, compareIds, setCompareIds, allPokemon, setCurrentPage }) => {
  const renderCompareCard = (data, index) => {
    if (!data) return <div className="p-32 flex justify-center"><Loader2 className="animate-spin text-slate-300" size={40} /></div>;
    const otherData = compareData[index === 0 ? 1 : 0];
    const themeColor = TYPE_COLORS[data.types[0].type.name] || '#777';

    return (
      <div 
        className="backdrop-blur-xl rounded-[4rem] p-12 border relative h-full flex flex-col transition-all overflow-hidden"
        style={{ 
          borderColor: `${themeColor}40`,
          background: `linear-gradient(145deg, ${themeColor}10 0%, rgba(255,255,255,0.85) 100%)`,
          boxShadow: `0 20px 40px -10px ${themeColor}20`
        }}
      >
        <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none" style={{ backgroundColor: themeColor }}></div>
        <PokemonSearchSelect 
          allList={allPokemon}
          currentId={data.id} 
          onSelect={(id) => {
            const newIds = [...compareIds];
            newIds[index] = id;
            setCompareIds(newIds);
          }} 
        />
        <div className="flex flex-col items-center mb-14">
          <div className="w-56 h-56 mb-8 bg-white rounded-[3.5rem] flex items-center justify-center p-12 relative shadow-inner border border-slate-50 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-white"></div>
              <img src={getImageUrl(data.id)} className="w-full h-full object-contain relative z-10 drop-shadow-2xl animate-float" alt="" />
          </div>
          <div className="text-2xl font-black italic tracking-widest mb-2 opacity-90 drop-shadow-sm" style={{ color: themeColor }}>
            #{String(data.id).padStart(3, '0')}
          </div>
          <h3 className="text-4xl font-black text-slate-800 tracking-tighter uppercase mb-4 text-center">{data.name_th}</h3>
          <div className="flex gap-3">{data.types.map(t => <TypeBadge key={t.type.name} type={t.type.name} />)}</div>
        </div>
        <div className="space-y-8 flex-1 px-4">
          {data.stats.map((s, idx) => {
            const otherVal = otherData?.stats[idx]?.base_stat || 0;
            const isWinner = s.base_stat > otherVal;
            return (
              <div key={s.stat.name} className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 w-24 truncate mr-4 tracking-tight">{STAT_NAMES_TH[s.stat.name] || s.stat.name}</span>
                <div className="flex-1 mx-4 bg-slate-100/50 h-2.5 rounded-full overflow-hidden shadow-inner">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${isWinner ? 'bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.4)]' : 'bg-slate-300'}`} 
                    style={{ width: `${(s.base_stat/255)*100}%` }}
                  ></div>
                </div>
                <span className={`text-lg font-black w-10 text-right ${isWinner ? 'text-emerald-500' : 'text-slate-400'}`}>{s.base_stat}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="animate-in fade-in duration-1000 pb-32 relative z-10 min-h-screen">
      <nav className="max-w-6xl mx-auto p-10">
        <button onClick={() => setCurrentPage('home')} className="flex items-center gap-3 text-slate-500 hover:text-slate-800 font-bold text-sm transition-all group bg-white/50 px-6 py-3 rounded-full shadow-sm border border-white">
          <ArrowLeft size={20} className="group-hover:-translate-x-2 transition-transform" /> กลับไปหน้าสมุดภาพ
        </button>
      </nav>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-black text-slate-800 tracking-tight mb-6">จำลองการต่อสู้ (Battle Simulation)</h2>
          <div className="w-24 h-1.5 bg-red-500 mx-auto rounded-full shadow-lg"></div>
        </div>
        <div className="grid md:grid-cols-2 gap-16 items-stretch relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-slate-800 text-white w-24 h-24 rounded-full items-center justify-center font-black shadow-2xl hidden md:flex border-[8px] border-slate-50 italic text-2xl animate-pulse">VS</div>
          {renderCompareCard(compareData[0], 0)}
          {renderCompareCard(compareData[1], 1)}
        </div>
      </div>
    </div>
  );
};

export default ComparisonPage;