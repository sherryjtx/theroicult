import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const container = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.stagger-reveal',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.2
        }
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={container}
      className="relative flex min-h-[100dvh] w-full items-end pb-24 px-8 md:px-24 overflow-hidden bg-background"
    >
      {/* Background with Dark Red Theme */}
      <div className="absolute inset-0 z-0 select-none">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-transparent z-10" />
        {/* Deep crimson overlay */}
        <div className="absolute inset-0 bg-[#DC143C]/10 mix-blend-overlay z-10" />
        <img 
          src="/ceo.jpeg" 
          alt="Sheharyar Abid - CEO" 
          className="h-full w-full object-cover object-center opacity-40 scale-105"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 flex flex-col items-start w-full max-w-4xl mt-auto pt-40">
        
        <h1 className="flex flex-col mb-8 leading-[1.1]">
          <span className="stagger-reveal font-heading font-bold text-4xl md:text-6xl lg:text-7xl text-white tracking-tight">
            Stop guessing the
          </span>
          <span className="stagger-reveal font-drama italic text-[#DC143C] text-7xl md:text-9xl lg:text-[10rem] pr-8 -mt-2">
            marketing game.
          </span>
        </h1>

        <p className="stagger-reveal font-body text-white/70 text-lg md:text-xl max-w-xl mb-12">
          We strip away the vanity metrics and focus purely on explosive, measurable revenue. Led by Sheharyar Abid.
        </p>
        
        <a 
          href="#book"
          className="stagger-reveal group relative overflow-hidden rounded-full bg-[#DC143C] px-10 py-5 text-lg font-heading font-bold text-white transition-all duration-300 hover:scale-[1.03] shadow-[0_0_40px_-10px_rgba(220,20,60,0.4)]"
        >
          <span className="relative z-10 flex items-center gap-3">
            Join The Cult
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform transition-transform group-hover:translate-x-1">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
          <span className="absolute inset-0 z-0 h-full w-full bg-[#E63946] -translate-x-full transition-transform duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:translate-x-0" />
        </a>
      </div>
    </section>
  );
}
