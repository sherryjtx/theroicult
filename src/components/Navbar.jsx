import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 mix-blend-difference">
      <nav 
        ref={navRef}
        className={`flex items-center justify-between px-8 py-4 transition-all duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
          isScrolled 
            ? 'w-full max-w-5xl rounded-[2rem] bg-surface/80 backdrop-blur-xl border border-white/10 shadow-lg mix-blend-normal'
            : 'w-full max-w-7xl rounded-none bg-transparent'
        }`}
      >
        <div className="text-xl font-heading font-bold uppercase tracking-widest text-[#DC143C]">
          The ROI Cult
        </div>
        
        <div className="hidden md:flex gap-8 items-center text-sm font-mono tracking-widest text-white/80">
          <a href="#features" className="hover:text-[#E63946] hover:-translate-y-[1px] transition-transform">Metrics</a>
          <a href="#philosophy" className="hover:text-[#E63946] hover:-translate-y-[1px] transition-transform">Philosophy</a>
          <a href="#protocol" className="hover:text-[#E63946] hover:-translate-y-[1px] transition-transform">Protocol</a>
        </div>

        <a 
          href="#book"
          className="group relative overflow-hidden rounded-full bg-[#DC143C] px-6 py-2 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.03]"
        >
          <span className="relative z-10 flex items-center gap-2">Book Audit</span>
          <span className="absolute inset-0 z-0 h-full w-full bg-[#E63946] -translate-x-full transition-transform duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:translate-x-0" />
        </a>
      </nav>
    </div>
  );
}
