'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { Globe, Cpu, Lock } from 'lucide-react';
import { useRef } from 'react';
import { cn } from '@/lib/utils';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const pillars = [
  {
    title: 'High Performance',
    description: 'هدفنا الأساسي هو بناء أنظمة سريعة جداً وقادرة إنها تشيل آلاف العمليات في نفس الوقت بدون أي تأخير.',
    icon: Cpu,
    color: 'text-accent-ali',
    glowColor: 'bg-accent-ali/10',
  },
  {
    title: 'Intuitive Experience',
    description: 'بنركز إن كل مشروع يكون سهل في الاستخدام وشكله يخطف العين، عشان نوصل تجربة مستخدم مالهاش منافس.',
    icon: Globe,
    color: 'text-accent-youssef',
    glowColor: 'bg-accent-youssef/10',
  },
  {
    title: 'Advanced Security',
    description: 'الأمان بالنسبة لنا مش رفاهية، إحنا بنحمي بياناتك وبيانات عملائك بأحدث تقنيات التشفير والـ Cyber-Defense.',
    icon: Lock,
    color: 'text-accent-nour',
    glowColor: 'bg-accent-nour/10',
  },
];

export default function Mission() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".pillar-card", {
      scrollTrigger: {
        trigger: container.current,
        start: "top 80%",
      },
      y: 80,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power4.out"
    });
  }, { scope: container });

  return (
    <section id="mission" ref={container} className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">إيه اللي بنقدمه؟</h2>
        <p className="text-zinc-400 max-w-3xl mx-auto text-xl leading-relaxed">
          إحنا فريق هدفه واحد: تحويل الأفكار المعقدة لمنتجات رقمية قوية، جميلة، ومنيعة. بنشتغل بتناغم تام عشان نضمن إن كل تفصيلة في مشروعك وصلت للكمالية.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {pillars.map((pillar, index) => (
          <div
            key={pillar.title}
            className="pillar-card group relative overflow-hidden glass-card p-12 rounded-[3rem] border border-glass-border hover:bg-white/[0.03] transition-colors duration-500"
          >
            <div className={cn(
              "absolute -top-12 -right-12 w-32 h-32 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700",
              pillar.glowColor
            )} />
            
            <div className={cn("p-5 rounded-2xl glass mb-10 inline-block", pillar.color)}>
              <pillar.icon size={36} />
            </div>
            
            <h3 className="text-3xl font-bold mb-6 font-mono text-white tracking-tight">{pillar.title}</h3>
            
            <p className="text-zinc-400 leading-relaxed text-lg">
              {pillar.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
