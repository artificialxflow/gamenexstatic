import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { CHARACTERS } from '../data';
import { motion } from 'motion/react';
import { Star, Swords, Shield, Zap, LayoutGrid, Heart } from 'lucide-react';

export default function WikiPage() {
  const { charId } = useParams();
  const character = CHARACTERS.find(c => c.id === charId) || CHARACTERS[0];
  const [activeTab, setActiveTab] = useState('Stats');
  const [level, setLevel] = useState(80);

  const stats = [
    { label: 'HP', value: Math.floor(character.stats.hp * (level / 80)), icon: Heart, color: 'text-red-500' },
    { label: 'ATK', value: Math.floor(character.stats.atk * (level / 80)), icon: Swords, color: 'text-orange-500' },
    { label: 'DEF', value: Math.floor(character.stats.def * (level / 80)), icon: Shield, color: 'text-blue-500' },
    { label: 'SPD', value: character.stats.spd, icon: Zap, color: 'text-yellow-500' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid lg:grid-cols-12 gap-12">
        {/* Left: Character Info */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          <div className="relative card-standard overflow-hidden aspect-[3/4] group">
            <img src={character.imageUrl} alt={character.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
            <div className={`absolute top-6 right-6 px-6 py-2 text-4xl font-black text-white rounded-xl shadow-2xl backdrop-blur-md border border-white/20 ${
              character.tier === 'S+' ? 'bg-rose-600/90' : 'bg-orange-500/90'
            }`}>
              {character.tier}
            </div>
            
            <div className="absolute bottom-6 inset-x-6 flex flex-col gap-2">
               <div className="flex gap-1">
                {[...Array(character.rarity)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-accent text-brand-accent drop-shadow-sm" />
                ))}
              </div>
              <h1 className="text-4xl font-black text-white drop-shadow-lg">{character.name}</h1>
            </div>
          </div>
          
          <div className="card-standard p-8 flex flex-col gap-6">
            <div className="flex flex-wrap gap-3">
              <span className="bg-slate-800 border border-border px-4 py-1.5 rounded-lg text-xs font-black uppercase text-slate-300">{character.element}</span>
              <span className="bg-brand-primary/10 border border-brand-primary/20 text-brand-primary px-4 py-1.5 rounded-lg text-xs font-black uppercase">{character.role}</span>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-background/50 rounded-xl border border-border">
                <span className="text-[10px] font-black text-slate-500 uppercase">Game</span>
                <p className="font-bold text-sm text-slate-200">{character.gameId === 'hsr' ? 'Honkai: Star Rail' : character.gameId}</p>
              </div>
              <div className="p-4 bg-background/50 rounded-xl border border-border">
                <span className="text-[10px] font-black text-slate-500 uppercase">Path</span>
                <p className="font-bold text-sm text-slate-200">{character.role}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Detailed Tabs */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          <div className="flex flex-wrap gap-2 p-1 bg-surface border border-border rounded-xl w-fit">
            {['Stats', 'Skills', 'Best Teams'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-2.5 rounded-lg text-sm font-black transition-all ${
                  activeTab === tab ? 'bg-brand-primary text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab === 'Stats' ? 'آمار پایه' : tab === 'Skills' ? 'مهارت‌ها' : 'تیم‌های پیشنهادی'}
              </button>
            ))}
          </div>

          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="card-standard p-10 min-h-[500px]"
          >
            {activeTab === 'Stats' && (
              <div className="flex flex-col gap-12">
                <div className="flex flex-col gap-6 bg-background/40 p-8 rounded-2xl border border-border/50">
                  <div className="flex justify-between items-center">
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-black uppercase text-brand-primary tracking-[0.2em]">Character Power Scope</span>
                      <h4 className="text-xl font-black text-white">سطح کاراکتر: {level}</h4>
                    </div>
                    <input 
                      type="range" min="1" max="80" value={level} 
                      onChange={(e) => setLevel(parseInt(e.target.value))}
                      className="w-48 accent-brand-primary h-1 bg-slate-800 rounded-full appearance-none cursor-pointer"
                    />
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-l from-brand-primary to-rose-400 shadow-[0_0_15px_rgba(225,29,72,0.5)]"
                      animate={{ width: `${(level / 80) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  {stats.map(stat => (
                    <div key={stat.label} className="p-6 bg-background/20 border border-border/50 rounded-2xl flex items-center justify-between hover:border-slate-500 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-xl bg-slate-800 border border-border ${stat.color} bg-opacity-20`}>
                          <stat.icon className="w-5 h-5" />
                        </div>
                        <span className="font-black text-xs uppercase tracking-widest text-slate-400">{stat.label}</span>
                      </div>
                      <span className="text-3xl font-black italic text-white tracking-tighter">{stat.value}</span>
                    </div>
                  ))}
                </div>
                
                <button className="btn-primary w-full py-4 text-xs font-black tracking-widest shadow-rose-900/20">
                  مشاهده لاگ تغییرات دیتابیس
                </button>
              </div>
            )}

            {activeTab === 'Skills' && (
              <div className="flex flex-col gap-8">
                {character.skills.map((skill, idx) => (
                  <div key={idx} className="p-8 bg-background/30 border border-border/40 rounded-2xl flex flex-col gap-4 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-1 h-full bg-brand-primary scale-y-0 group-hover:scale-y-100 transition-transform origin-top" />
                    <div className="flex justify-between items-start">
                      <h3 className="text-2xl font-black text-white">{skill.name}</h3>
                      <span className="text-[10px] px-3 py-1 bg-brand-secondary/10 border border-brand-secondary/20 text-brand-secondary font-black rounded-full uppercase tracking-tighter">
                        {skill.type}
                      </span>
                    </div>
                    <p className="text-slate-400 leading-relaxed font-medium">{skill.description}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'Best Teams' && (
              <div className="flex flex-col gap-8">
                <div className="p-6 bg-brand-primary/5 border border-brand-primary/10 rounded-2xl">
                  <p className="text-brand-primary/80 text-sm font-bold leading-relaxed">
                    این ترکیب‌ها بر اساس تحلیل داده‌های آماری و هم‌افزایی (Synergy) مهارت‌ها پیشنهاد شده‌اند. برای نتایج بهتر، توصیه می‌شود تجهیزات مناسب را نیز بررسی کنید.
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  {character.bestTeams.map(tid => {
                    const mate = CHARACTERS.find(c => c.id === tid);
                    return mate ? (
                      <Link to={`/wiki/${tid}`} key={tid} className="flex items-center gap-6 p-5 bg-background/30 border border-border/40 rounded-2xl hover:border-brand-primary/40 hover:bg-background transition-all group">
                        <div className="w-16 h-16 rounded-xl overflow-hidden border border-border shrink-0">
                          <img src={mate.imageUrl} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                        </div>
                        <div className="flex flex-col gap-1">
                          <h4 className="font-black text-white text-lg">{mate.name}</h4>
                          <span className="text-[10px] text-brand-primary font-black uppercase tracking-widest">{mate.role}</span>
                        </div>
                      </Link>
                    ) : null;
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
