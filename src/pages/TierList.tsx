import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CHARACTERS, GAMES } from '../data';
import { Filter, Search, ChevronDown, Star, LayoutGrid, List } from 'lucide-react';
import { Tier } from '../types';
import { Link } from 'react-router-dom';

const TIERS: Tier[] = ['S+', 'S', 'A', 'B', 'C', 'D'];

export default function TierListPage() {
  const [selectedGame, setSelectedGame] = useState('hsr');
  const [activeFilter, setActiveFilter] = useState('All');
  
  const filteredCharacters = CHARACTERS.filter(c => 
    c.gameId === selectedGame && (activeFilter === 'All' || c.role.includes(activeFilter))
  );

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'S+': return 'from-rose-600 to-rose-700 shadow-rose-900/40 text-white';
      case 'S': return 'from-orange-500 to-orange-600 shadow-orange-900/40 text-white';
      case 'A': return 'from-amber-400 to-amber-500 shadow-amber-900/40 text-background';
      case 'B': return 'from-blue-500 to-blue-600 shadow-blue-900/40 text-white';
      default: return 'from-slate-500 to-slate-600 shadow-slate-900/40 text-white';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex flex-col gap-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-end justify-between gap-8 border-b border-border pb-8">
          <div className="flex flex-col gap-3">
            <h1 className="text-4xl font-black text-white tracking-tight">
              تییر لیست هوشمند <span className="text-brand-primary uppercase">{selectedGame}</span>
            </h1>
            <p className="text-slate-400 font-medium tracking-wide">بروزرسانی شده برای نسخه جدید - تحلیل جامع تمامی کاراکترها</p>
          </div>
          
          <div className="flex bg-surface border border-border p-1 rounded-xl shadow-inner">
            <button className="px-5 py-2 bg-brand-primary text-white rounded-lg text-xs font-black shadow-md">کلی (Meta)</button>
            <button className="px-5 py-2 text-slate-400 hover:text-white transition-colors text-xs font-black">Memory of Chaos</button>
            <button className="px-5 py-2 text-slate-400 hover:text-white transition-colors text-xs font-black">Pure Fiction</button>
          </div>
        </div>

        {/* Filters and Search Bar */}
        <div className="grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-4 flex items-center gap-4 bg-surface border border-border p-3 rounded-xl shadow-lg">
            <Gamepad2 className="w-5 h-5 text-brand-primary" />
            <select 
              value={selectedGame}
              onChange={(e) => setSelectedGame(e.target.value)}
              className="bg-transparent font-black text-sm text-slate-200 focus:outline-none cursor-pointer w-full"
            >
              {GAMES.map(g => <option key={g.id} value={g.id} className="bg-surface">{g.name}</option>)}
            </select>
          </div>
          
          <div className="lg:col-span-8 flex flex-wrap gap-2">
            {['All', 'Nihility', 'Preservation', 'Abundance', 'Harmony'].map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-5 py-2 rounded-xl text-xs font-black transition-all border transform active:scale-95 ${
                  activeFilter === f 
                    ? 'bg-brand-primary border-brand-primary text-white shadow-lg' 
                    : 'bg-surface border-border text-slate-400 hover:border-slate-500'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Tier List Grid */}
        <div className="flex flex-col gap-8">
          {TIERS.map(tier => {
            const charsInTier = filteredCharacters.filter(c => c.tier === tier);
            if (charsInTier.length === 0) return null;
            
            return (
              <motion.div 
                key={tier}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row gap-6 items-stretch"
              >
                <div className={`md:w-28 w-full h-20 md:h-auto flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br shadow-xl ${getTierColor(tier)}`}>
                  <span className="text-5xl font-black italic tracking-tighter">{tier[0]}</span>
                  {tier.includes('+') && <span className="text-xl font-black -mt-2">+</span>}
                </div>
                
                <div className="flex-1 bg-surface/30 border border-border rounded-2xl p-6 flex gap-5 flex-wrap items-start content-start shadow-xl backdrop-blur-sm min-h-[140px]">
                  <AnimatePresence>
                    {charsInTier.map(char => (
                      <Link key={char.id} to={`/wiki/${char.id}`}>
                        <motion.div
                          layout
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          whileHover={{ y: -8, scale: 1.05 }}
                          className="group relative w-24 flex flex-col items-center gap-2 cursor-pointer"
                        >
                          <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden border-2 border-border group-hover:border-brand-primary transition-colors shadow-lg">
                            <img src={char.imageUrl} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity" />
                            
                            <div className="absolute top-1 right-1 bg-background/80 backdrop-blur-sm text-[8px] text-white px-2 py-0.5 rounded-full font-black border border-border uppercase">
                              {char.role.split(' ').pop()}
                            </div>
                            
                            {char.tier === 'S+' && (
                              <div className="absolute top-1 left-1">
                                <Star className="w-3 h-3 fill-brand-accent text-brand-accent drop-shadow-md" />
                              </div>
                            )}
                          </div>
                          
                          <div className="text-[10px] font-bold text-center text-slate-300 group-hover:text-white transition-colors leading-tight px-1">
                            {char.name}
                          </div>
                        </motion.div>
                      </Link>
                    ))}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

