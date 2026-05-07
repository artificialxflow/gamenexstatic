/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import TierListPage from './pages/TierList';
import WikiPage from './pages/Wiki';
import AdminPage from './pages/Admin';

import GamesPage from './pages/Games';

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background selection:bg-brand-primary selection:text-white">
      <Navbar />
      <main className="min-h-[calc(100vh-200px)]">
        {children}
      </main>
      <footer className="bg-surface border-t border-border py-16 px-4 mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center text-white font-black italic">GN</div>
              <span className="text-xl font-black text-white">GAMENEX</span>
            </div>
            <p className="text-sm text-slate-500 max-w-xs leading-relaxed">
              مرجع تخصصی و دیتابیس هوشمند بازی‌های سبک گاچا. ارائه دهنده آخرین اخبار، تییر لیست‌ها و راهنماهای حرفه‌ای.
            </p>
            <p className="text-xs text-slate-600">© ۲۰۲۶ گیم‌نکس. تمامی حقوق محفوظ است.</p>
          </div>
          <div className="flex gap-8 font-bold text-sm">
            <a href="#" className="text-slate-400 hover:text-brand-primary transition-colors">توییتر (X)</a>
            <a href="#" className="text-slate-400 hover:text-brand-secondary transition-colors">دیسکورد</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">تماس با ما</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">قوانین و مقررات</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tier-list" element={<TierListPage />} />
          <Route path="/tier-list/:gameId" element={<TierListPage />} />
          <Route path="/wiki/:charId" element={<WikiPage />} />
          <Route path="/games" element={<GamesPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}



