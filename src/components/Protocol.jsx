import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Protocol() {
  const containerRef = useRef(null);
  
  const steps = [
    { num: '01', title: 'Audit & Tear Down', desc: 'We analyze your current funnels, ad accounts, and creative to find exact points of failure and hidden revenue.' },
    { num: '02', title: 'Build The Machine', desc: 'We implement high-converting creatives, precise targeting, and data-driven landing pages.' },
    { num: '03', title: 'Relentless Scale', desc: 'Once positive ROI is established, we scale aggressively to maximize your market share.' }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card');
      
      cards.forEach((card, i) => {
        if (i !== cards.length - 1) {
          gsap.to(card, {
            scale: 0.9,
            opacity: 0.2,
            filter: 'blur(10px)',
            scrollTrigger: {
              trigger: cards[i + 1],
              start: 'top bottom',
              end: 'top top',
              scrub: true,
            }
          });
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="protocol" ref={containerRef} className="py-24 bg-background px-6 relative">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-heading font-bold text-4xl md:text-5xl text-center text-white mb-24">The Execution <span className="text-[#DC143C]">Protocol</span></h2>
        
        <div className="relative space-y-4">
          {steps.map((step, i) => (
            <div 
              key={i} 
              className="protocol-card sticky top-32 w-full min-h-[40vh] bg-surface rounded-[2rem] border border-white/10 p-10 md:p-16 shadow-2xl flex flex-col justify-between"
              style={{
                zIndex: i + 1,
              }}
            >
              <div className="font-mono text-[#DC143C] text-sm md:text-base mb-8">STEP // {step.num}</div>
              <div>
                <h3 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4">{step.title}</h3>
                <p className="font-body text-white/60 text-lg md:text-xl max-w-2xl">{step.desc}</p>
              </div>
              
              {/* Decorative Geometric */}
              <div className="absolute top-10 right-10 md:right-16 md:top-16 opacity-10">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#DC143C" strokeWidth="1" strokeDasharray="4 4">
                  <circle cx="12" cy="12" r="10"/>
                  <circle cx="12" cy="12" r="4"/>
                  <path d="M12 2v20M2 12h20"/>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
