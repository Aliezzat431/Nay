'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Mail, ArrowUpRight, MessageCircle } from 'lucide-react';
import { FaFacebook as Facebook } from 'react-icons/fa';
import { useRef } from 'react';

const members = [
  {
    name: 'Ali',
    role: 'The Architect',
    photo: '/Ali.jpg',
    whatsapp: 'https://wa.me/201146971208',
    facebook: 'https://www.facebook.com/ali.ezzat.5872682/',
  },
  {
    name: 'Youssef',
    role: 'The Visionary',
    photo: '/youssef.jpg',
    whatsapp: 'https://wa.me/201102749778',
    facebook: 'https://www.facebook.com/youssef.mahmoud.996928',
  },
  {
    name: 'Nour',
    role: 'The Guardian',
    photo: '/Nour.jpg',
    whatsapp: 'https://wa.me/201557835159',
    facebook: 'https://www.facebook.com/tapasko.1',
  },
];

export default function Contact() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".contact-card", {
      scrollTrigger: {
        trigger: container.current,
        start: "top 80%",
      },
      y: 60,
      opacity: 0,
      duration: 1.5,
      ease: "power4.out"
    });
  }, { scope: container });

  return (
    <section id="contact" ref={container} className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="contact-card glass-card rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden border border-glass-border">
        <div className="absolute inset-0 bg-gradient-to-b from-accent-ali/10 to-transparent opacity-30" />
        
        <div className="relative z-10">
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter mb-10 bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent leading-tight">
            يلا نبني الـ <br /> Next Standard.
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16 mb-20">
            {members.map((member) => (
              <div key={member.name} className="flex flex-col items-center gap-4 p-8 glass rounded-[3rem] border border-white/5 hover:border-white/10 transition-all duration-500 group">
                <div className="relative w-32 h-32 mb-4">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <img 
                    src={member.photo} 
                    alt={member.name} 
                    className="w-full h-full object-cover rounded-full border-2 border-white/10 group-hover:border-white/30 transition-all duration-500"
                  />
                </div>
                
                <p className="text-2xl font-bold text-white tracking-tight">{member.name}</p>
                <p className="text-zinc-500 font-mono text-xs uppercase tracking-[0.2em]">{member.role}</p>
                
                <div className="flex gap-4 mt-4">
                  <a 
                    href={member.whatsapp} 
                    target="_blank" 
                    className="p-3 bg-green-500/10 text-green-500 rounded-full hover:bg-green-500 hover:text-white transition-all transform hover:scale-110"
                    title="WhatsApp"
                  >
                    <MessageCircle size={20} />
                  </a>
                  <a 
                    href={member.facebook} 
                    target="_blank" 
                    className="p-3 bg-blue-500/10 text-blue-500 rounded-full hover:bg-blue-500 hover:text-white transition-all transform hover:scale-110"
                    title="Facebook"
                  >
                    <Facebook size={20} />
                  </a>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex flex-col items-center gap-8">
            <a 
              href="mailto:team@nay.digital" 
              className="inline-flex items-center gap-4 px-12 py-6 bg-white text-black font-black rounded-full text-2xl hover:scale-105 active:scale-95 transition-all duration-300 group shadow-2xl font-mono"
            >
              GET IN TOUCH
              <ArrowUpRight className="group-hover:-translate-x-2 group-hover:-translate-y-2 transition-transform scale-x-[-1]" />
            </a>
            
            <a 
              href="https://www.facebook.com/nay.collective" 
              target="_blank" 
              className="flex items-center gap-3 text-zinc-500 hover:text-white transition-colors text-lg font-bold group"
            >
              <Facebook size={24} className="group-hover:scale-110 transition-transform" /> NAY COLLECTIVE PAGE
            </a>
          </div>
        </div>
      </div>
      
      <footer className="mt-24 text-center text-zinc-600 text-sm font-mono tracking-widest uppercase mb-10">
        &copy; 2026 NAY COLLECTIVE — ALL RIGHTS RESERVED
      </footer>
    </section>
  );
}
