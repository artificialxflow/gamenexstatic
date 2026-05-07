import { motion } from 'motion/react';
import { GAMES, CHARACTERS } from '../data';
import { ArrowLeft, Zap, TrendingUp, ShieldCheck, Newspaper, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const latestUpdates = [
    { title: 'تحلیل قدرت آکرون (Acheron) در نسخه ۲.۱', date: '۲ ساعت پیش', category: 'راهنما' },
    { title: 'تییر لیست جدید Zenless Zone Zero منتشر شد', date: '۶ ساعت پیش', category: 'تییر لیست' },
    { title: 'بهترین تیم‌ها برای کافکا در آپدیت جدید', date: '۱ روز پیش', category: 'استراتژی' },
  ];

  return (
    <div className="flex flex-col gap-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-32 px-4 bg-gradient-to-b from-slate-900 to-background border-b border-border">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-8"
          >
            <div className="inline-flex items-center gap-2 bg-slate-800 border border-border px-4 py-1.5 rounded-full w-fit font-bold text-xs text-brand-primary">
              <Zap className="w-4 h-4 fill-brand-primary" />
              نسخه ۴.۵ جینشین ایمپکت منتشر شد
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tight text-white">
              مرجع تخصصی <br/> 
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-brand-primary to-rose-400 font-black">بازی‌های گاچا</span>
            </h1>
            
            <p className="text-xl font-medium text-slate-400 max-w-lg leading-relaxed">
              آمارهای دقیق، تییر لیست‌های هوشمند و راهنماهای حرفه‌ای برای بازیکنانی که به دنبال برتری هستند.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link to="/tier-list" className="btn-primary flex items-center gap-2 text-lg px-8">
                مشاهده تییر لیست
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <button className="btn-secondary text-lg px-8">جستجوی کاراکترها</button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="hidden lg:grid grid-cols-2 gap-4"
          >
            {CHARACTERS.slice(0, 4).map((char, i) => (
              <div key={char.id} className={`card-standard group relative overflow-hidden aspect-[4/5] ${i % 2 === 1 ? 'translate-y-8' : ''}`}>
                <img src={char.imageUrl} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 right-4 left-4">
                  <span className="text-[10px] font-black uppercase text-brand-primary">{char.role}</span>
                  <p className="text-white font-bold">{char.name}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Latest Games Grid */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-8 bg-brand-primary rounded-full"></div>
            <h2 className="text-3xl font-black text-white">انتخاب بازی</h2>
          </div>
          <Link to="/games" className="text-slate-400 hover:text-white font-bold flex items-center gap-1 group">
            مشاهده همه
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          </Link>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {GAMES.map((game) => (
            <motion.div
              key={game.id}
              whileHover={{ y: -5 }}
              className="card-standard group overflow-hidden"
            >
              <div className="h-44 overflow-hidden relative">
                <img src={game.bannerUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-slate-900 to-transparent">
                  <h3 className="text-xl font-black text-white">{game.name}</h3>
                </div>
              </div>
              <div className="p-5 flex flex-col gap-4">
                <p className="text-slate-400 text-xs font-medium leading-relaxed line-clamp-2">{game.description}</p>
                <div className="grid grid-cols-2 gap-2">
                  <button className="bg-slate-800 hover:bg-slate-700 py-2 rounded-lg text-[10px] font-black transition-colors">تییر لیست</button>
                  <button className="bg-slate-800 hover:bg-slate-700 py-2 rounded-lg text-[10px] font-black transition-colors">ویکی</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Updates & Features */}
      <section className="max-w-7xl mx-auto px-4 w-full grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <Newspaper className="text-brand-primary w-6 h-6" />
            <h2 className="text-2xl font-black text-white">آخرین اخبار و راهنماها</h2>
          </div>
          <div className="flex flex-col gap-4">
            {latestUpdates.map((update, i) => (
              <div key={i} className="card-standard p-5 flex items-center justify-between hover:bg-surface-hover cursor-pointer">
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-black text-brand-primary uppercase tracking-widest">{update.category}</span>
                  <h4 className="font-bold text-slate-100">{update.title}</h4>
                </div>
                <span className="text-slate-500 text-xs font-bold">{update.date}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface/50 border border-border rounded-2xl p-8 flex flex-col gap-8">
          <h3 className="text-xl font-black text-white px-2 border-r-4 border-brand-primary">چرا گیم‌نکس؟</h3>
          <div className="flex flex-col gap-6">
            <div className="flex gap-4">
              <div className="shrink-0 w-10 h-10 bg-rose-500/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="text-brand-primary w-5 h-5" />
              </div>
              <div>
                <h5 className="font-bold text-slate-200">دقت ریاضی</h5>
                <p className="text-slate-500 text-xs mt-1 leading-relaxed">تحلیل‌های ما بر اساس محاسبات واقعی بازی انجام می‌شود.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="shrink-0 w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                <ShieldCheck className="text-brand-secondary w-5 h-5" />
              </div>
              <div>
                <h5 className="font-bold text-slate-200">جامعیت محتوا</h5>
                <p className="text-slate-500 text-xs mt-1 leading-relaxed">از تجهیزات تا بهترین ترکیب‌های تیمی، همه در یکجا.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="shrink-0 w-10 h-10 bg-amber-500/10 rounded-lg flex items-center justify-center">
                <Zap className="text-brand-accent w-5 h-5" />
              </div>
              <div>
                <h5 className="font-bold text-slate-200">آپدیت روزانه</h5>
                <p className="text-slate-500 text-xs mt-1 leading-relaxed">تیم ما روزانه تغییرات پچ‌ها را بررسی و اعمال می‌کند.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
