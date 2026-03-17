import React, { useState, useEffect } from 'react';
import { TYPE_COLORS } from '../constants';
import { getImageUrl } from '../utils/helpers';
import TypeBadge from './TypeBadge';

const PokemonCard = ({ pokemon, onClick }) => {
  const [details, setDetails] = useState(null);

  useEffect(() => {
    let isMounted = true;
    fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon.id}`)
      .then(res => res.json())
      .then(data => {
        if (isMounted) setDetails(data);
      })
      .catch(err => console.error(err));
    return () => { isMounted = false; };
  }, [pokemon.id]);

  const themeColor = details ? TYPE_COLORS[details.types[0].type.name] : '#cbd5e1';

  return (
    <div 
      onClick={onClick}
      className="group rounded-[2.5rem] p-7 shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer border flex flex-col items-center relative hover:-translate-y-3 overflow-hidden backdrop-blur-md"
      style={{ 
        background: details ? `linear-gradient(145deg, ${themeColor}15 0%, rgba(255,255,255,0.85) 100%)` : 'rgba(255,255,255,0.4)',
        borderColor: details ? `${themeColor}40` : 'rgba(255,255,255,0.6)',
        boxShadow: details ? `0 10px 30px -10px ${themeColor}30` : ''
      }}
    >
      <div 
        className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-40 group-hover:opacity-70 transition-opacity duration-500 pointer-events-none"
        style={{ backgroundColor: themeColor }}
      ></div>

      <div 
        className="absolute top-5 right-6 font-black text-3xl italic select-none transition-all duration-500 opacity-80 group-hover:opacity-100 group-hover:scale-110 drop-shadow-sm" 
        style={{ color: details ? themeColor : '#94a3b8' }}
      >
        #{String(pokemon.id).padStart(3, '0')}
      </div>
      
      <div className="relative w-36 h-36 my-6">
        <div className="absolute inset-[-12px] bg-white/80 rounded-full scale-100 group-hover:scale-110 transition-transform duration-700 shadow-inner border border-white"></div>
        <img 
          src={getImageUrl(pokemon.id)} 
          className="relative z-10 w-full h-full object-contain transform group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-700 drop-shadow-xl" 
          alt={pokemon.name}
          loading="lazy"
        />
      </div>
      
      <div className="text-center w-full relative z-10 flex flex-col items-center">
        <h3 className="text-lg font-black text-slate-800 tracking-tight transition-colors uppercase drop-shadow-sm group-hover:text-slate-900 mb-3 truncate w-full px-2">
          {pokemon.name_th}
        </h3>
        
        <div className="flex justify-center gap-1.5 h-6">
          {details ? details.types.map(t => (
            <TypeBadge key={t.type.name} type={t.type.name} />
          )) : (
            <div className="w-16 h-5 bg-slate-200 rounded-full animate-pulse"></div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PokemonCard;
