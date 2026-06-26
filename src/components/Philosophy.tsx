'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { useRef } from 'react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Philosophy() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".phi-text", {
      scrollTrigger: {
        trigger: container.current,
        start: "top 80%",
      },
      y: 50,
      opacity: 0,
      duration: 1.2,
      stagger: 0.3,
      ease: "power3.out"
    });
  }, { scope: container });

  return (
    <section ref={container} className="py-32 px-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-64 bg-accent-youssef/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <span className="phi-text text-zinc-500 font-mono text-sm uppercase tracking-[0.4em] mb-6 block">Our Vision</span>
        <h2 className="phi-text text-5xl md:text-7xl font-bold mb-16 tracking-tight leading-tight">
          لما الـ Logic يقابل الـ Art، <br />
          والـ Security يحميهم.
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 text-right mt-24">
          <div className="phi-text">
            <h4 className="text-2xl font-bold mb-6 flex items-center gap-4 justify-end">
              Synergistic Development
              <div className="h-1 w-12 bg-accent-ali" />
            </h4>
            <p className="text-zinc-400 leading-relaxed text-lg">
              إحنا مابنشتغلش لوحدنا. بنكتب كود بيحترم التصميم المخطط له، وبنتأكد إن كل خطوة ماشية بأمان تام. النتيجة هي منتج Clean، جميل، ومحمي.
            </p>
          </div>
          <div className="phi-text">
            <h4 className="text-2xl font-bold mb-6 flex items-center gap-4 justify-end">
              Security by Design
              <div className="h-1 w-12 bg-accent-nour" />
            </h4>
            <p className="text-zinc-400 leading-relaxed text-lg">
              في وقتنا ده، الجمال مالوش لازمة من غير أمان. إحنا بنحط الـ Security في قلب المشروع من أول يوم، مش مجرد خطوة بتيجي في الآخر.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
