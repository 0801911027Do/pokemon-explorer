import React, { useState, useEffect, useRef } from 'react';
import { ChevronRight } from 'lucide-react';
import { getImageUrl } from '../utils/helpers';

const PokemonSearchSelect = ({ allList, currentId, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const dropdownRef = useRef(null);

  const filtered = allList.filter(p => 
    p.name.toLowerCase().includes(query.toLowerCase()) || 
    p.name_th.includes(query) || 
    p.id.toString() === query
  ).slice(0, 50);

  const selected = allList.find(p => p.id === currentId);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative w-full mb-6" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-white/80 backdrop-blur-md p-5 rounded-2xl flex justify-between items-center border border-white hover:border-red-400 transition-all font-bold text-slate-700 shadow-md group"
      >
        <span className="truncate">{selected ? `${selected.name_th}` : 'เลือกโปเกมอน...'}</span>
        <ChevronRight size={18} className={`transform transition-transform text-slate-300 group-hover:text-red-400 ${isOpen ? 'rotate-90' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-2 w-full bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white overflow-hidden animate-in fade-in zoom-in duration-200">
          <div className="p-4 border-b bg-slate-50/50">
            <input 
              autoFocus
              className="w-full p-3 bg-white rounded-xl outline-none text-sm font-medium border border-slate-200 focus:border-red-300 transition-colors shadow-inner"
              placeholder="พิมพ์ชื่อภาษาไทย หรือ อังกฤษ..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="max-h-60 overflow-y-auto custom-scrollbar">
            {filtered.map(p => (
              <div 
                key={p.id}
                onClick={() => { onSelect(p.id); setIsOpen(false); setQuery(''); }}
                className="p-4 hover:bg-red-50/50 cursor-pointer flex items-center gap-4 border-b border-slate-50 last:border-0 transition-colors"
              >
                <img src={getImageUrl(p.id)} className="w-10 h-10 object-contain drop-shadow-sm" alt="" loading="lazy" />
                <div className="flex-1 text-sm font-bold text-slate-700">{p.name_th}</div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">#{p.id}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PokemonSearchSelect;
