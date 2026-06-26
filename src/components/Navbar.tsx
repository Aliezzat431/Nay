'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 py-4",
        scrolled ? "bg-black/20 backdrop-blur-md border-b border-white/5 py-3" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold tracking-tighter">NAY</div>
        
        <div className="hidden md:flex gap-8 text-sm font-medium text-zinc-400">
          <a href="#" className="hover:text-white transition-colors">الرئيسية</a>
          <a href="#trio" className="hover:text-white transition-colors">الفريق</a>
          <a href="#masterpiece" className="hover:text-white transition-colors">أعمالنا</a>
          <a href="#contact" className="hover:text-white transition-colors">كلمونا</a>
        </div>
        
        <button className="glass px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest border border-white/10 hover:bg-white/5 transition-colors">
          Let's Talk
        </button>
      </div>
    </motion.nav>
  );
}
