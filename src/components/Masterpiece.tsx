'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { Database, Layout, ShieldAlert, Monitor, Zap, HeartPulse } from 'lucide-react';
import { useRef } from 'react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Masterpiece() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".bento-item", {
      scrollTrigger: {
        trigger: container.current,
        start: "top 70%",
      },
      scale: 0.9,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: "power2.out"
    });
  }, { scope: container });

  return (
    <section id="masterpiece" ref={container} className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 text-right">
        <div>
          <span className="text-zinc-500 font-mono text-sm uppercase tracking-[0.3em] mb-3 block">Flagship Project</span>
          <h2 className="text-6xl font-bold tracking-tight">Pharma Nile</h2>
        </div>
        <p className="text-zinc-400 max-w-md text-lg leading-relaxed">
          نظام متكامل لإدارة الصيدليات، بيغير مفهوم الـ Pharmacy Management من خلال Architecture قوية و Security مضمون.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bento-item md:col-span-3 md:row-span-2 glass-card rounded-[3rem] overflow-hidden min-h-[500px] relative group border border-glass-border">
          <div className="absolute inset-0 bg-gradient-to-bl from-accent-ali/30 via-transparent to-transparent opacity-50" />
          <div className="absolute inset-0 flex flex-col justify-end p-16">
            <h3 className="text-4xl font-bold mb-6">Centralized Dashboard</h3>
            <p className="text-zinc-300 max-w-2xl text-xl leading-relaxed">
              مشروع اتنفذ بأعلى معايير الـ <span className="text-white font-bold">Coding</span>، واتصمم برؤية فنية، واتأمن بأقوى بروتوكولات الحماية.
            </p>
          </div>
        </div>

        <div className="bento-item glass-card rounded-[2rem] p-10 flex flex-col justify-between border border-glass-border">
          <Database className="text-accent-ali" size={40} />
          <div>
            <h4 className="text-xl font-bold mb-3">Inventory ذكي</h4>
            <p className="text-zinc-400">تتبع لأكثر من 50 ألف صنف في 12 فرع في نفس اللحظة.</p>
          </div>
        </div>

        <div className="bento-item glass-card rounded-[2rem] p-10 flex flex-col justify-between border border-glass-border">
          <Layout className="text-accent-youssef" size={40} />
          <div>
            <h4 className="text-xl font-bold mb-3">Responsive UI</h4>
            <p className="text-zinc-400">لوحة تحكم سريعة وعملية مهما كان نوع الجهاز اللي مستخدمه.</p>
          </div>
        </div>

        <div className="bento-item md:row-span-2 glass-card rounded-[2rem] p-10 flex flex-col gap-10 relative overflow-hidden group border border-glass-border">
          <div className="absolute top-0 left-0 w-full h-1 bg-accent-nour opacity-50" />
          <ShieldAlert className="text-accent-nour" size={40} />
          <div>
            <h4 className="text-xl font-bold mb-3">Bulletproof Security</h4>
            <p className="text-zinc-400">تشفير تام لبيانات العملاء وحماية كاملة لكل العمليات المالية.</p>
          </div>
          <div className="mt-auto space-y-6">
             <div className="flex items-center gap-4 text-sm text-zinc-500">
               <HeartPulse size={18} className="text-accent-nour" />
               <span>Patient Data Privacy</span>
             </div>
             <div className="flex items-center gap-4 text-sm text-zinc-500">
               <Monitor size={18} className="text-accent-ali" />
               <span>System Integration</span>
             </div>
             <div className="flex items-center gap-4 text-sm text-zinc-500">
               <Zap size={18} className="text-accent-youssef" />
               <span>Real-time Analytics</span>
             </div>
          </div>
        </div>

        <div className="bento-item md:col-span-2 glass-card rounded-[2rem] p-10 flex items-center justify-between group cursor-pointer hover:bg-white/[0.05] transition-all border border-glass-border">
          <div>
             <h4 className="text-2xl font-bold mb-2">اقرأ الـ Case Study بالكامل</h4>
             <p className="text-zinc-500 text-lg">شوف إزاي حلينا المشاكل التقنية اللي واجهتنا.</p>
          </div>
          <div className="h-14 w-14 rounded-full border border-glass-border flex items-center justify-center group-hover:-rotate-45 transition-transform duration-500 bg-white/5">
            &larr;
          </div>
        </div>
      </div>
    </section>
  );
}
