import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Target, Activity, Zap } from 'lucide-react';

export default function Features() {
  const shufflerRef = useRef(null);
  const typeRef = useRef(null);
  const cursorRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Shuffler Animation
      const cards = gsap.utils.toArray('.shuffle-item');
      if (cards.length) {
        gsap.to(cards, {
          y: (i) => i * -15,
          scale: (i) => 1 - (i * 0.05),
          opacity: (i) => 1 - (i * 0.2),
          duration: 0.5,
          stagger: 0.1,
          ease: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
          repeat: -1,
          repeatDelay: 2
        });
      }

      // Typewriter Animation
      if (typeRef.current) {
        const text = typeRef.current.innerText;
        typeRef.current.innerText = '';
        const chars = text.split('');
        chars.forEach(char => {
          const span = document.createElement('span');
          span.innerText = char;
          span.style.opacity = '0';
          typeRef.current.appendChild(span);
        });
        
        gsap.to(typeRef.current.children, {
          opacity: 1,
          stagger: 0.05,
          duration: 0.1,
          ease: 'none',
          scrollTrigger: {
            trigger: typeRef.current,
            start: 'top 80%',
          }
        });
      }

      // Cursor Animation
      if (cursorRef.current) {
        const t = gsap.timeline({ repeat: -1, repeatDelay: 1 });
        t.to(cursorRef.current, { x: 50, y: 50, duration: 1, ease: 'power2.inOut' })
         .to(cursorRef.current, { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 })
         .to('.day-cell', { backgroundColor: '#DC143C', color: '#fff', duration: 0.2 }, "-=0.1")
         .to(cursorRef.current, { x: 150, y: 10, duration: 1, ease: 'power2.inOut', delay: 0.5 });
      }

    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="features" className="py-32 px-6 md:px-12 lg:px-24 bg-background">
      <div className="max-w-7xl mx-auto space-y-24">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-white mb-6">Built for <span className="text-[#DC143C]">Performance</span></h2>
          <p className="font-body text-white/60 max-w-2xl text-lg">We don't do fluffy branding. We build systematic, relentless marketing systems designed purely to scale your business.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Card 1: Clear Metrics */}
          <div className="bg-surface border border-white/5 p-8 rounded-[2rem] flex flex-col relative overflow-hidden group hover:border-[#DC143C]/50 transition-colors">
            <h3 className="font-heading text-xl font-bold text-white mb-2 flex items-center gap-2"><Target className="text-[#DC143C]" size={20}/> Clear Metrics</h3>
            <p className="font-body text-white/50 text-sm mb-12">No confusing reports. Just the numbers that matter.</p>
            
            <div className="relative h-48 mt-auto flex justify-center items-end pb-4" ref={shufflerRef}>
              {[
                { label: "ROAS (Return on Ad Spend)", val: "4.2x" },
                { label: "CAC (Acq. Cost)", val: "$124" },
                { label: "LTV (Lifetime Value)", val: "$890" }
              ].map((stat, i) => (
                <div key={i} className="shuffle-item absolute bottom-4 w-full bg-background border border-white/10 rounded-xl p-4 shadow-xl flex justify-between items-center">
                  <span className="font-mono text-xs text-white/60">{stat.label}</span>
                  <span className="font-heading text-lg text-[#E63946] font-bold">{stat.val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: Dedicated Attention */}
          <div className="bg-surface border border-white/5 p-8 rounded-[2rem] flex flex-col relative overflow-hidden group hover:border-[#DC143C]/50 transition-colors">
            <h3 className="font-heading text-xl font-bold text-white mb-2 flex items-center gap-2"><Activity className="text-[#DC143C]" size={20}/> Direct Access</h3>
            <p className="font-body text-white/50 text-sm mb-8">We don't hand your account off.</p>
            
            <div className="bg-[#050505] rounded-xl p-4 h-48 mt-auto border border-white/5 font-mono text-sm leading-relaxed text-[#DC143C]/90 relative">
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#DC143C] animate-pulse" />
                <span className="text-[10px] text-white/40 uppercase">Live Feed</span>
              </div>
              <div className="mt-6" ref={typeRef}>
                &gt; Initialization...
                &gt; Direct line established.
                &gt; Sheharyar is reviewing the account.
                &gt; Optimizing ad sets...
                &gt; Executing new creatives...
              </div>
              <span className="animate-pulse bg-[#DC143C] w-2 h-4 inline-block ml-1 align-middle" />
            </div>
          </div>

          {/* Card 3: Growth Strategy */}
          <div className="bg-surface border border-white/5 p-8 rounded-[2rem] flex flex-col relative overflow-hidden group hover:border-[#DC143C]/50 transition-colors">
            <h3 className="font-heading text-xl font-bold text-white mb-2 flex items-center gap-2"><Zap className="text-[#DC143C]" size={20}/> Relentless Action</h3>
            <p className="font-body text-white/50 text-sm mb-8">Continuous execution, week after week.</p>
            
            <div className="bg-[#0A0A0A] rounded-xl border border-white/5 p-4 mt-auto h-48 relative">
               <div className="grid grid-cols-7 gap-1 text-center text-xs font-mono text-white/30 mb-2">
                 <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
               </div>
               <div className="grid grid-cols-7 gap-2">
                 {Array.from({length: 14}).map((_, i) => (
                   <div key={i} className={`aspect-square rounded ${i === 9 ? 'day-cell bg-surface' : 'bg-surface'}`} />
                 ))}
               </div>
               
               <svg ref={cursorRef} className="absolute top-10 left-10 text-white drop-shadow-xl" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 4L11.92 20.6L13.65 13.65L20.6 11.92L4 4Z" fill="currentColor" stroke="black" strokeWidth="2" strokeLinejoin="round"/>
               </svg>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
