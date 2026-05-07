import { motion } from 'motion/react';
import { CHARACTERS } from '../data';
import { Plus, Edit2, Trash2, Users, Gamepad2, TrendingUp, Search } from 'lucide-react';

export default function AdminPage() {
  const stats = [
    { label: 'کل کاراکترها', value: CHARACTERS.length, icon: Users, color: 'bg-blue-500/20 text-blue-500' },
    { label: 'بازی‌های فعال', value: 4, icon: Gamepad2, color: 'bg-emerald-500/20 text-emerald-500' },
    { label: 'بازدید امروز', value: '۱۲.۵k', icon: TrendingUp, color: 'bg-rose-500/20 text-rose-500' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 flex flex-col gap-12">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-border">
        <div>
          <h1 className="text-4xl font-black text-white italic">داشبورد مدیریت</h1>
          <p className="text-slate-400 font-medium mt-1">مدیریت محتوای پلتفرم و آنالیز آمارها</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus className="w-5 h-5" />
          افزودن کاراکتر
        </button>
      </header>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((s, idx) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="card-standard p-8 flex items-center justify-between"
          >
            <div className="flex flex-col gap-1">
              <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest">{s.label}</span>
              <span className="text-4xl font-black text-white tracking-tighter">{s.value}</span>
            </div>
            <div className={`p-4 rounded-2xl ${s.color}`}>
              <s.icon className="w-8 h-8" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Characters Table */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black text-white">لیست کاراکترهای اخیر</h2>
          <div className="relative">
            <input 
              type="text" 
              placeholder="جستجو در لیست..."
              className="bg-surface border border-border rounded-lg px-4 py-2 pr-10 text-xs focus:outline-none focus:ring-1 focus:ring-brand-primary w-64 text-slate-200"
            />
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
          </div>
        </div>

        <div className="card-standard overflow-hidden overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead className="bg-background/40 border-b border-border">
              <tr>
                <th className="p-5 font-black uppercase text-[10px] tracking-widest text-slate-500">کاراکتر</th>
                <th className="p-5 font-black uppercase text-[10px] tracking-widest text-slate-500">بازی</th>
                <th className="p-5 font-black uppercase text-[10px] tracking-widest text-slate-500">تییر</th>
                <th className="p-5 font-black uppercase text-[10px] tracking-widest text-slate-500">نقش</th>
                <th className="p-5 font-black uppercase text-[10px] tracking-widest text-slate-500 text-left">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {CHARACTERS.map(char => (
                <tr key={char.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="p-5 flex items-center gap-4">
                    <img src={char.imageUrl} className="w-12 h-12 rounded-lg object-cover border border-border" />
                    <span className="font-bold text-slate-200">{char.name}</span>
                  </td>
                  <td className="p-5 uppercase text-[10px] font-black text-slate-500">{char.gameId}</td>
                  <td className="p-5">
                    <span className={`px-4 py-1 text-white font-black text-[10px] rounded-lg shadow-lg ${
                      char.tier === 'S+' ? 'bg-rose-600' : 'bg-orange-500'
                    }`}>
                      {char.tier}
                    </span>
                  </td>
                  <td className="p-5 text-[11px] font-bold text-slate-400">{char.role}</td>
                  <td className="p-5 text-left px-5">
                    <div className="flex items-center justify-end gap-2">
                       <button className="p-2.5 bg-slate-800 border border-border rounded-lg hover:border-brand-secondary text-slate-400 hover:text-brand-secondary transition-all">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-2.5 bg-slate-800 border border-border rounded-lg hover:border-brand-primary text-slate-400 hover:text-brand-primary transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
