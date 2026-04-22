import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.reveal-word', {
        y: 50,
        opacity: 0,
        rotation: 5,
        duration: 1,
        stagger: 0.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 75%',
        }
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="philosophy" className="py-40 bg-[#050505] relative overflow-hidden flex items-center justify-center border-y border-white/5">
      {/* Background Grid */}
      <div className="absolute inset-0 z-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#DC143C 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      
      <div ref={textRef} className="max-w-5xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
        <p className="font-heading text-lg md:text-2xl text-white/50 mb-8 max-w-2xl">
          <span className="reveal-word inline-block mr-2">Most</span>
          <span className="reveal-word inline-block mr-2">marketing</span>
          <span className="reveal-word inline-block mr-2">agencies</span>
          <span className="reveal-word inline-block mr-2">focus</span>
          <span className="reveal-word inline-block mr-2">on</span>
          <span className="reveal-word inline-block mr-2">likes</span>
          <span className="reveal-word inline-block mr-2">and</span>
          <span className="reveal-word inline-block">follows.</span>
        </p>

        <h2 className="font-drama text-5xl md:text-7xl lg:text-8xl text-white leading-[1.1]">
          <span className="reveal-word inline-block mr-4">We</span>
          <span className="reveal-word inline-block mr-4">focus</span>
          <span className="reveal-word inline-block mr-4">on</span>
          <span className="reveal-word inline-block text-[#DC143C] italic pr-4">revenue.</span>
        </h2>
      </div>
    </section>
  );
}
