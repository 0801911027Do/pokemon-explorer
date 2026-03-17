import React from 'react';
import { ArrowLeft, Info, Zap, Sparkles } from 'lucide-react';
import { TYPE_COLORS, HABITAT_TH } from '../constants';
import { formatName, getImageUrl, getThaiName } from '../utils/helpers';
import PokeballLoader from '../components/PokeballLoader';
import TypeBadge from '../components/TypeBadge';
import StatBar from '../components/StatBar';

const DetailPage = ({ 
  pokemonDetail, speciesDetail, formsData, evoChain, translatedEntry, 
  setCurrentPage, setSelectedId 
}) => {
  if (!pokemonDetail) return <div className="min-h-screen flex items-center justify-center bg-transparent"><PokeballLoader /></div>;
  const mainType = pokemonDetail.types[0].type.name;
  const themeColor = TYPE_COLORS[mainType] || '#777';

  const alternativeFormsRaw = formsData.filter(f => !f.is_default);
  const alternativeForms = [];
  const seenFormNames = new Set();
  alternativeFormsRaw.forEach(v => {
      const tName = getThaiName(v.pokemon.name);
      if (!seenFormNames.has(tName)) {
          seenFormNames.add(tName);
          alternativeForms.push(v);
      }
  });

  const getCategory = () => {
      if (!speciesDetail) return 'Pokémon';
      const genus = speciesDetail.genera.find(g => g.language.name === 'en');
      return genus ? genus.genus : 'Pokémon';
  };

  const getHabitat = () => {
      if (!speciesDetail || !speciesDetail.habitat) return 'พบได้หลากหลายพื้นที่';
      return HABITAT_TH[speciesDetail.habitat.name] || speciesDetail.habitat.name;
  };

  const renderEvoNode = (node) => {
    if(!node) return null;
    const id = node.species.url.split('/').slice(-2, -1)[0];
    const nameTh = getThaiName(node.species.name);
    
    return (
        <div key={id} className="flex flex-col md:flex-row items-center gap-6">
            <div 
                onClick={() => setSelectedId(id)}
                className="flex flex-col items-center cursor-pointer group bg-white/60 backdrop-blur-md p-6 rounded-[2rem] hover:bg-white hover:shadow-2xl transition-all border border-white hover:-translate-y-2"
            >
                <div className="relative w-24 h-24 mb-3">
                    <div className="absolute inset-0 bg-slate-100 rounded-full scale-100 group-hover:scale-110 transition-transform"></div>
                    <img src={getImageUrl(id)} className="w-full h-full object-contain relative z-10 drop-shadow-md group-hover:scale-110 transition-transform" />
                </div>
                <span className="font-black text-slate-700 text-sm">{nameTh}</span>
                <span className="text-[10px] font-bold text-slate-400 mt-1 uppercase">#{id}</span>
            </div>
            
            {node.evolves_to.length > 0 && (
                <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="text-slate-300 font-black text-3xl rotate-90 md:rotate-0 drop-shadow-sm">➡</div>
                    <div className="flex flex-col gap-6 border-l-4 md:border-l-0 md:border-t-4 border-slate-200/50 pl-6 md:pl-0 md:pt-6">
                        {node.evolves_to.map(child => renderEvoNode(child))}
                    </div>
                </div>
            )}
        </div>
    );
  };

  return (
    <div className="animate-in slide-in-from-bottom-10 duration-700 pb-32 relative z-10 min-h-screen">
      <nav className="max-w-6xl mx-auto p-10 flex justify-between items-center">
        <button onClick={() => setCurrentPage('home')} className="flex items-center gap-3 text-slate-500 hover:text-slate-800 font-bold text-sm transition-all group bg-white/50 px-6 py-3 rounded-full shadow-sm border border-white">
          <ArrowLeft size={20} className="group-hover:-translate-x-2 transition-transform" /> กลับไปหน้ารายการ
        </button>
      </nav>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-start">
        
        <div className="relative group sticky top-32">
          <div 
            className="backdrop-blur-xl rounded-[4rem] p-12 md:p-20 shadow-2xl flex flex-col items-center border relative overflow-hidden w-full min-h-[500px] justify-center transition-all duration-700"
            style={{ 
              borderColor: `${themeColor}40`,
              background: `linear-gradient(145deg, ${themeColor}10 0%, rgba(255,255,255,0.7) 100%)`
            }}
          >
              <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-multiply" style={{ background: `radial-gradient(circle at top right, ${themeColor}, transparent 70%)` }}></div>
              <div className="absolute -bottom-20 -left-20 w-96 h-96 blur-3xl opacity-20 pointer-events-none rounded-full" style={{ backgroundColor: themeColor }}></div>
              
              <div 
                className="absolute top-0 right-0 p-16 font-black text-[12rem] italic leading-none select-none opacity-[0.12]"
                style={{ color: themeColor }}
              >
                #{pokemonDetail.id}
              </div>
              
              <img src={getImageUrl(pokemonDetail.id)} className="w-[350px] h-[350px] md:w-[450px] md:h-[450px] object-contain relative z-10 animate-float drop-shadow-2xl" alt="" />
          </div>
        </div>

        <div className="flex flex-col gap-10">
          <div>
              <div className="text-3xl md:text-4xl font-black italic tracking-widest mb-3 opacity-90 drop-shadow-sm" style={{ color: themeColor }}>
                #{String(pokemonDetail.id).padStart(3, '0')}
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-slate-800 tracking-tighter mb-6 leading-tight uppercase drop-shadow-sm">{pokemonDetail.name_th}</h1>
              <p className="text-2xl text-slate-400 font-bold italic mb-6 uppercase tracking-widest">{formatName(pokemonDetail.name)}</p>
              <div className="flex flex-wrap gap-3">
                  {pokemonDetail.types.map(t => <TypeBadge key={t.type.name} type={t.type.name} />)}
              </div>
          </div>

          <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl border border-white shadow-lg relative overflow-hidden">
              <div className="absolute top-4 left-4 text-6xl opacity-10 font-serif text-slate-800">"</div>
              <h3 className="text-lg font-black text-slate-700 mb-4 flex items-center gap-3 relative z-10">
                  <Info className="text-blue-500" size={20}/> ลักษณะและพฤติกรรม (Pokédex Entry)
              </h3>
              <p className="text-slate-700 font-medium leading-relaxed text-lg relative z-10 whitespace-pre-line">
                  {translatedEntry}
              </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/60 backdrop-blur-md p-6 rounded-[2rem] border border-white shadow-md flex flex-col justify-center items-center text-center">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">ส่วนสูง (Height)</p>
                  <p className="font-black text-2xl text-slate-800">{pokemonDetail.height / 10} <span className="text-sm text-slate-500">m</span></p>
              </div>
              <div className="bg-white/60 backdrop-blur-md p-6 rounded-[2rem] border border-white shadow-md flex flex-col justify-center items-center text-center">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">น้ำหนัก (Weight)</p>
                  <p className="font-black text-2xl text-slate-800">{pokemonDetail.weight / 10} <span className="text-sm text-slate-500">kg</span></p>
              </div>
              <div className="bg-white/60 backdrop-blur-md p-6 rounded-[2rem] border border-white shadow-md flex flex-col justify-center items-center text-center">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">สายพันธุ์ (Category)</p>
                  <p className="font-black text-xl text-slate-800">{getCategory()}</p>
              </div>
              <div className="bg-white/60 backdrop-blur-md p-6 rounded-[2rem] border border-white shadow-md flex flex-col justify-center items-center text-center">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">ถิ่นที่อยู่ (Habitat)</p>
                  <p className="font-black text-xl text-slate-800">{getHabitat()}</p>
              </div>
          </div>
          
          <div className="bg-white/60 backdrop-blur-md rounded-[3rem] p-10 md:p-12 shadow-xl border border-white">
            <h3 className="text-xl font-black text-slate-700 mb-8 flex items-center gap-4">
              <div className="w-14 h-1.5 bg-slate-300 rounded-full"></div>
              ค่าพลังพื้นฐาน (Base Stats)
            </h3>
            <div className="grid">
              {pokemonDetail.stats.map(s => (
                <StatBar key={s.stat.name} label={s.stat.name} value={s.base_stat} color={themeColor} />
              ))}
            </div>

            <div className="mt-12 pt-12 border-t border-slate-200/50">
              <h4 className="text-sm font-black text-slate-500 mb-6 uppercase tracking-widest">ความสามารถ (Abilities)</h4>
              <div className="flex flex-wrap gap-4">
                  {pokemonDetail.abilities.map(a => (
                      <span key={a.ability.name} className="px-7 py-3 bg-white/80 rounded-2xl text-sm font-black text-slate-600 border border-white uppercase tracking-wider shadow-sm hover:text-red-500 transition-colors cursor-default">
                          {formatName(a.ability.name)}
                      </span>
                  ))}
              </div>
            </div>
          </div>

          {alternativeForms.length > 0 && (
              <div className="bg-white/60 backdrop-blur-md rounded-[3rem] p-10 md:p-12 shadow-xl border border-white">
                  <h3 className="text-xl font-black text-slate-700 mb-8 flex items-center gap-4">
                      <Zap className="text-blue-500" /> ฟอร์มพิเศษ (Alternative Forms)
                  </h3>
                  <div className="flex flex-wrap gap-6">
                      {alternativeForms.map(v => {
                          const formId = v.pokemon.url.split('/').slice(-2, -1)[0];
                          const isCurrent = formId == pokemonDetail.id;
                          return (
                              <div 
                                  key={formId}
                                  onClick={() => !isCurrent && setSelectedId(formId)}
                                  className={`flex flex-col items-center p-6 rounded-[2rem] transition-all cursor-pointer border-2
                                      ${isCurrent ? 'bg-white border-red-400 shadow-xl scale-105' : 'bg-white/50 border-white hover:bg-white hover:shadow-xl hover:-translate-y-2'}`}
                              >
                                  <img src={getImageUrl(formId)} className="w-24 h-24 object-contain drop-shadow-lg mb-4" />
                                  <span className="font-bold text-slate-700 text-sm text-center max-w-[140px]">
                                      {getThaiName(v.pokemon.name)}
                                  </span>
                              </div>
                          )
                      })}
                  </div>
              </div>
          )}

          {evoChain && (
              <div className="bg-white/60 backdrop-blur-md rounded-[3rem] p-10 md:p-12 shadow-xl border border-white overflow-x-auto custom-scrollbar">
                  <h3 className="text-xl font-black text-slate-700 mb-8 flex items-center gap-4">
                      <Sparkles className="text-amber-500" /> สายวิวัฒนาการ (Evolution Chain)
                  </h3>
                  <div className="flex items-center w-max min-w-full pb-6">
                      {renderEvoNode(evoChain)}
                  </div>
              </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DetailPage;
