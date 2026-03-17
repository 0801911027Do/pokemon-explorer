import React from 'react';
import { Search, Scale, Plus } from 'lucide-react';
import { REGIONS } from '../constants';
import PokeballLoader from '../components/PokeballLoader';
import PokemonCard from '../components/PokemonCard';

const HomePage = ({
  filteredList, totalCount, loading, searchTerm, setSearchTerm,
  selectedRegion, setSelectedRegion, loadMore, setCurrentPage, setSelectedId
}) => {
  return (
    <div className="animate-in fade-in duration-1000 relative z-10">
      <header className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-10 mb-16">
            <div className="relative">
              <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
                <div className="w-12 h-12 bg-blue-500 rounded-full border-[5px] border-white shadow-xl animate-pulse ring-4 ring-blue-500/20"></div>
                <div className="flex gap-3">
                    <div className="w-3 h-3 bg-red-400 rounded-full shadow-sm"></div>
                    <div className="w-3 h-3 bg-yellow-300 rounded-full shadow-sm"></div>
                    <div className="w-3 h-3 bg-emerald-400 rounded-full shadow-sm"></div>
                </div>
              </div>
              <h1 className="text-6xl md:text-7xl font-black text-slate-800 tracking-tighter leading-none mb-4">
                สมุดภาพ <span className="text-red-500 drop-shadow-sm">โปเกมอน</span>
              </h1>
              <p className="text-slate-500 font-bold text-sm md:text-base tracking-wide mt-4">รวบรวมข้อมูลโปเกมอนและร่างเมก้าทั้งหมดกว่า 1,300+ ร่าง</p>
            </div>
            
            <button 
              onClick={() => setCurrentPage('compare')}
              className="bg-slate-800 text-white px-10 py-5 rounded-[2rem] font-black text-sm hover:bg-red-500 transition-all shadow-2xl hover:-translate-y-2 active:scale-95 mx-auto md:mx-0 flex items-center gap-3 group"
            >
              <Scale size={20} className="group-hover:rotate-12 transition-transform" />
              วิเคราะห์การต่อสู้
            </button>
          </div>

          <div className="relative mb-14 max-w-4xl mx-auto md:mx-0">
            <Search className="absolute left-7 top-1/2 -translate-y-1/2 text-slate-400" size={24} />
            <input 
              type="text" 
              placeholder="ค้นหาด้วยชื่อภาษาไทย (เช่น เมก้า, อโลลา), อังกฤษ หรือหมายเลข ID..."
              className="w-full pl-16 pr-10 py-6 bg-white/80 backdrop-blur-md border border-white focus:border-red-300 focus:bg-white rounded-[2.5rem] outline-none transition-all text-xl font-medium text-slate-700 shadow-lg placeholder:text-slate-400"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex gap-3 overflow-x-auto pb-6 no-scrollbar mask-fade scroll-smooth">
            {REGIONS.map(reg => (
              <button
                key={reg.name}
                onClick={() => setSelectedRegion(reg)}
                className={`px-8 py-3 rounded-full whitespace-nowrap font-bold text-sm transition-all
                  ${selectedRegion.name === reg.name ? 'bg-slate-800 text-white shadow-xl -translate-y-1' : 'bg-white/70 backdrop-blur-sm text-slate-500 hover:text-slate-800 border border-white hover:border-slate-300'}`}
              >
                {reg.name}
              </button>
            ))}
          </div>
          
          <div className="mt-8 text-sm font-bold text-slate-400 flex items-center justify-center md:justify-start gap-4">
            <div className="w-12 h-0.5 bg-slate-200"></div>
            พบโปเกมอนทั้งหมด {totalCount} รูปแบบ
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-12 px-6">
        {loading ? <PokeballLoader /> : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-10">
              {filteredList.map(pokemon => (
                <PokemonCard 
                  key={pokemon.id} 
                  pokemon={pokemon} 
                  onClick={() => { setSelectedId(pokemon.id); setCurrentPage('detail'); window.scrollTo(0,0); }} 
                />
              ))}
            </div>

            {filteredList.length < totalCount && (
              <div className="mt-24 flex justify-center">
                <button 
                  onClick={loadMore}
                  className="flex items-center gap-4 bg-white/80 backdrop-blur-md border border-white px-16 py-6 rounded-full font-black text-sm text-slate-500 hover:text-red-500 hover:border-red-200 hover:shadow-2xl transition-all group shadow-xl"
                >
                  <Plus size={20} className="group-hover:rotate-180 transition-transform duration-500" />
                  โหลดข้อมูลเพิ่มเติม
                </button>
              </div>
            )}

            {totalCount === 0 && (
              <div className="text-center py-20 bg-slate-50 rounded-[3rem] border border-dashed border-slate-200">
                <p className="text-slate-400 font-bold text-lg">ไม่พบข้อมูลโปเกมอนที่คุณค้นหา</p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default HomePage;