'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function Hero() {
  const container = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    
    // Badge Animation
    tl.from(".hero-badge", {
      y: 20,
      opacity: 0,
      duration: 0.8,
      ease: "power2.out"
    })
    // Title Animation with 3D effect
    .from(titleRef.current, {
      y: 100,
      opacity: 0,
      rotateX: -20, // قللت الزاوية شوية لتكون أوضح
      filter: "blur(10px)", // تأثير ضبابية بيختفي
      duration: 1.2,
      ease: "power4.out",
    }, "-=0.4")
    // Subtitle Animation
    .from(subRef.current, {
      y: 20,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    }, "-=0.8")
    // Buttons Animation
    .from(".hero-btns > *", {
      scale: 0.9,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: "back.out(1.5)",
    }, "-=0.6");

    // Background Blob Movement
    gsap.to(".glow-blob", {
      x: "random(-30, 30)",
      y: "random(-30, 30)",
      scale: "random(0.9, 1.1)",
      duration: 8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }, { scope: container });

  return (
    <section ref={container} className="relative flex flex-col items-center justify-center min-h-screen px-6 overflow-hidden pt-20">
      
      {/* Background Glow Effect */}
      <div className="glow-blob absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="glow-blob absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="text-center z-10 max-w-5xl mx-auto">
        {/* Badge */}
        <div className="hero-badge mb-8 inline-block">
          <span className="px-5 py-2 text-xs font-bold tracking-widest uppercase border border-white/10 bg-white/5 backdrop-blur-md rounded-full text-zinc-300 shadow-lg">
            🚀 متاحين لمشاريع 2026
          </span>
        </div>
        
        {/* Main Title */}
        <h1 
          ref={titleRef}
          className="text-7xl sm:text-9xl md:text-[11rem] font-black tracking-tighter mb-6 bg-gradient-to-br from-white via-zinc-200 to-zinc-600 bg-clip-text text-transparent leading-[0.9]"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          NAY
        </h1>
        
        {/* Description */}
        <p 
          ref={subRef}
          className="max-w-2xl mx-auto text-lg md:text-2xl text-zinc-400 font-light leading-relaxed mb-12 px-2"
        >
          بنقدم حلول رقمية متكاملة بدمج الـ 
          <span className="text-white font-semibold mx-1">High-Performance Code</span>، 
          <span className="text-white font-semibold mx-1">Creative Design</span>، والـ 
          <span className="text-white font-semibold mx-1">Cybersecurity</span>.
          <br className="hidden md:block" />
          فريق واحد.. رؤية واحدة.. منتج مختلف.
        </p>
        
        {/* Buttons */}
        <div className="hero-btns flex flex-col sm:flex-row justify-center gap-5">
          <a 
            href="https://pharma-nile.vercel.app" 
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-8 py-4 bg-white text-black font-bold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95"
          >
            <span className="relative z-10">شوف مشروع Pharma Nile</span>
            <div className="absolute inset-0 bg-zinc-200 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
          </a>
          
          <button className="px-8 py-4 glass border border-white/10 text-white rounded-full hover:bg-white/10 hover:border-white/20 transition-all duration-300 font-medium backdrop-blur-sm">
            تواصل معانا
          </button>
        </div>
      </div>
    </section>
  );
}