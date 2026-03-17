import React, { useState, useMemo, useEffect } from 'react';
import { REGIONS, ITEMS_PER_PAGE, POKEDEX_ENTRIES_TH } from './constants';
import { getThaiName } from './utils/helpers';
import HomePage from './pages/HomePage';
import DetailPage from './pages/DetailPage';
import ComparisonPage from './pages/ComparisonPage';
import './index.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [allPokemon, setAllPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState(null);
  
  // Detail States
  const [pokemonDetail, setPokemonDetail] = useState(null);
  const [speciesDetail, setSpeciesDetail] = useState(null);
  const [evoChain, setEvoChain] = useState(null);
  const [formsData, setFormsData] = useState([]);
  const [translatedEntry, setTranslatedEntry] = useState('กำลังประมวลผลข้อมูล...');

  // Search/Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState(REGIONS[0]);
  const [displayLimit, setDisplayLimit] = useState(ITEMS_PER_PAGE);
  const [compareIds, setCompareIds] = useState([1, 4]);
  const [compareData, setCompareData] = useState([null, null]);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const res = await fetch('[https://pokeapi.co/api/v2/pokemon?limit=1500](https://pokeapi.co/api/v2/pokemon?limit=1500)');
        const data = await res.json();
        
        const uniquePokemon = [];
        const seenNames = new Set();

        data.results.forEach((p) => {
          const id = parseInt(p.url.split('/').slice(-2, -1)[0]);
          const name_th = getThaiName(p.name);
          
          if (!seenNames.has(name_th)) {
            seenNames.add(name_th);
            uniquePokemon.push({
              name: p.name,
              name_th: name_th,
              id: id,
              url: p.url
            });
          }
        });
        
        setAllPokemon(uniquePokemon);
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch pokemon list", error);
      }
    };
    fetchAll();
  }, []);

  useEffect(() => {
    if (selectedId) {
      setPokemonDetail(null);
      setSpeciesDetail(null);
      setEvoChain(null);
      setFormsData([]);
      setTranslatedEntry('กำลังประมวลผลข้อมูล...');

      fetch(`https://pokeapi.co/api/v2/pokemon/${selectedId}`)
        .then(res => res.json())
        .then(data => {
            data.name_th = getThaiName(data.name);
            setPokemonDetail(data);

            if(data.species && data.species.url) {
                fetch(data.species.url)
                  .then(r => r.json())
                  .then(species => {
                      setSpeciesDetail(species);
                      if(species.varieties) setFormsData(species.varieties);
                      if(species.evolution_chain?.url) {
                          fetch(species.evolution_chain.url)
                            .then(r => r.json())
                            .then(evo => setEvoChain(evo.chain));
                      }
                  });
            }
        })
        .catch(err => console.error(err));
    }
  }, [selectedId]);

  useEffect(() => {
    if (!speciesDetail || !pokemonDetail) return;

    if (POKEDEX_ENTRIES_TH[pokemonDetail.id]) {
      setTranslatedEntry(POKEDEX_ENTRIES_TH[pokemonDetail.id]);
    } else {
      const entry = speciesDetail.flavor_text_entries.find(f => f.language.name === 'en');
      const engText = entry ? entry.flavor_text.replace(/[\n\f\r]/g, ' ') : '';

      if (engText) {
        setTranslatedEntry('กำลังแปลภาษาไทยอัตโนมัติ...');
        fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=th&dt=t&q=${encodeURIComponent(engText)}`)
          .then(res => res.json())
          .then(data => {
            const translatedText = data[0].map(item => item[0]).join('');
            setTranslatedEntry(translatedText);
          })
          .catch(() => {
            setTranslatedEntry(`${engText}\n(ไม่สามารถเชื่อมต่อระบบแปลภาษาอัตโนมัติได้)`);
          });
      } else {
        setTranslatedEntry('ไม่พบข้อมูลลักษณะพฤติกรรมในฐานข้อมูลหลัก');
      }
    }
  }, [speciesDetail, pokemonDetail]);

  useEffect(() => {
    const fetchCompare = async () => {
      const results = await Promise.all(
        compareIds.map(id => fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then(r => r.json()))
      );
      const mappedResults = results.map(data => {
          if(!data) return null;
          data.name_th = getThaiName(data.name);
          return data;
      });
      setCompareData(mappedResults);
    };
    fetchCompare();
  }, [compareIds]);

  useEffect(() => {
    setDisplayLimit(ITEMS_PER_PAGE);
  }, [searchTerm, selectedRegion]);

  const { filteredList, totalCount } = useMemo(() => {
    let list = allPokemon;
    
    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase();
      list = list.filter(p => 
        p.name.toLowerCase().includes(lowerSearch) || 
        p.name_th.includes(searchTerm) || 
        p.id.toString() === searchTerm
      );
    } else {
      list = list.filter(p => p.id <= 1025);
      
      if (selectedRegion.name !== 'ทั้งหมด') {
        list = list.slice(selectedRegion.offset, selectedRegion.offset + selectedRegion.limit);
      }
    }
    return {
      filteredList: list.slice(0, displayLimit),
      totalCount: list.length
    };
  }, [allPokemon, searchTerm, selectedRegion, displayLimit]);

  const loadMore = () => setDisplayLimit(prev => prev + ITEMS_PER_PAGE);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-global selection:bg-red-200 overflow-x-hidden relative">
      <div className="fixed inset-0 z-0 bg-slate-50 pointer-events-none">
          <div className="bg-blob bg-red-400 -top-40 -left-40"></div>
          <div className="bg-blob bg-blue-300 top-1/2 -right-40" style={{ animationDelay: '-10s' }}></div>
          <div className="bg-blob bg-yellow-200 -bottom-40 left-1/4" style={{ animationDelay: '-20s' }}></div>
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      </div>

      <nav className="fixed top-0 w-full z-[100] bg-white/70 backdrop-blur-xl border-b border-white/50 py-5 px-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4 cursor-pointer group" onClick={() => setCurrentPage('home')}>
            <div className="relative w-12 h-12">
                <div className="absolute inset-0 bg-slate-800 rounded-full shadow-lg transition-transform duration-700 group-hover:rotate-180 border-[3px] border-white">
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/30"></div>
                    <div className="absolute top-1/2 left-1/2 w-3.5 h-3.5 bg-white border-2 border-slate-800 rounded-full -translate-x-1/2 -translate-y-1/2 shadow-inner"></div>
                </div>
            </div>
            <span className="font-black text-2xl tracking-tight text-slate-800 drop-shadow-sm">สมุดภาพ<span className="text-red-500 ml-1">โปเกมอน</span></span>
          </div>
          <div className="flex gap-10 font-bold text-sm">
            <button onClick={() => setCurrentPage('home')} className={`transition-all relative group py-2 ${currentPage === 'home' ? 'text-red-500' : 'text-slate-500 hover:text-slate-800'}`}>
                แกลเลอรี
                <div className={`absolute bottom-0 left-0 h-0.5 bg-red-500 transition-all duration-300 ${currentPage === 'home' ? 'w-full' : 'w-0 group-hover:w-full'}`}></div>
            </button>
            <button onClick={() => setCurrentPage('compare')} className={`transition-all relative group py-2 ${currentPage === 'compare' ? 'text-red-500' : 'text-slate-500 hover:text-slate-800'}`}>
                เปรียบเทียบ
                <div className={`absolute bottom-0 left-0 h-0.5 bg-red-500 transition-all duration-300 ${currentPage === 'compare' ? 'w-full' : 'w-0 group-hover:w-full'}`}></div>
            </button>
          </div>
        </div>
      </nav>

      <div className="relative pt-6">
        {currentPage === 'home' && (
          <HomePage 
            filteredList={filteredList} totalCount={totalCount} loading={loading}
            searchTerm={searchTerm} setSearchTerm={setSearchTerm}
            selectedRegion={selectedRegion} setSelectedRegion={setSelectedRegion}
            loadMore={loadMore} setCurrentPage={setCurrentPage} setSelectedId={setSelectedId}
          />
        )}
        {currentPage === 'detail' && (
          <DetailPage 
            pokemonDetail={pokemonDetail} speciesDetail={speciesDetail} 
            formsData={formsData} evoChain={evoChain} translatedEntry={translatedEntry}
            setCurrentPage={setCurrentPage} setSelectedId={setSelectedId}
          />
        )}
        {currentPage === 'compare' && (
          <ComparisonPage 
            compareData={compareData} compareIds={compareIds} 
            setCompareIds={setCompareIds} allPokemon={allPokemon} 
            setCurrentPage={setCurrentPage} 
          />
        )}
      </div>

      <footer className="bg-white/50 backdrop-blur-md py-20 px-6 text-center border-t border-white relative z-10 mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="w-16 h-16 bg-white/80 rounded-[1.5rem] mx-auto mb-8 border border-white shadow-xl flex items-center justify-center group overflow-hidden relative">
              <div className="absolute inset-0 bg-red-500 translate-y-full group-hover:translate-y-1/2 transition-transform duration-500"></div>
              <div className="w-4 h-4 bg-slate-200 rounded-full border-2 border-white relative z-10"></div>
          </div>
          <p className="text-slate-800 font-black text-2xl tracking-tight mb-3">ฐานข้อมูลโปเกมอนแห่งประเทศไทย</p>
          <p className="text-slate-500 text-sm font-bold max-w-sm mx-auto leading-loose opacity-80">
            ระบบทำงานด้วย PokeAPI รองรับการค้นหาครบทั้งรูปแบบปกติและร่างเมก้า
          </p>
          <div className="mt-12 flex justify-center gap-10 text-xs font-bold text-slate-400">
              <span className="hover:text-red-500 cursor-pointer transition-colors">นโยบายความเป็นส่วนตัว</span>
              <span className="hover:text-red-500 cursor-pointer transition-colors">เงื่อนไขการใช้งาน</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
