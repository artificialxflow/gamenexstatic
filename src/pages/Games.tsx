import { motion } from 'motion/react';
import { GAMES } from '../data';
import { Link } from 'react-router-dom';

export default function GamesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-4 border-b border-border pb-8">
          <h1 className="text-4xl font-black text-white italic">پایگاه داده بازی‌ها</h1>
          <p className="text-slate-400 font-medium">تمامی بازی‌های مورد بررسی در پلتفرم گیم‌نکس</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {GAMES.map((game, idx) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="card-standard overflow-hidden group"
            >
              <div className="relative h-64">
                <img src={game.bannerUrl} alt={game.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                <div className="absolute bottom-6 right-6">
                  <h2 className="text-4xl font-black text-white italic drop-shadow-lg">{game.name}</h2>
                </div>
              </div>
              <div className="p-8 flex flex-col gap-6">
                <p className="text-slate-400 font-medium leading-relaxed">{game.description}</p>
                <div className="flex gap-4">
                  <Link to="/tier-list" className="btn-primary flex-1 text-center">مشاهده تییر لیست</Link>
                  <button className="btn-secondary flex-1">ویکی کاراکترها</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
