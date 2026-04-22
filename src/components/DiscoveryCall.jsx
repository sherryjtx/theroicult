import React from 'react';

export default function DiscoveryCall() {
  return (
    <section id="book" className="py-40 px-6 bg-background relative overflow-hidden flex flex-col items-center justify-center text-center">
      {/* Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#DC143C]/20 blur-[120px] rounded-full pointer-events-none z-0" />
      
      <div className="relative z-10 max-w-3xl flex flex-col items-center">
        <h2 className="font-heading font-bold text-5xl md:text-7xl text-white mb-6">Ready to <span className="text-[#DC143C]">Scale?</span></h2>
        <p className="font-body text-white/70 text-lg md:text-xl mb-12 max-w-xl">
          Stop throwing money at agencies that don't care. Book a direct audit with Sheharyar and find out exactly how much revenue you're leaving on the table.
        </p>
        
        <a 
          href="https://calendly.com" 
          target="_blank" 
          rel="noreferrer"
          className="group relative overflow-hidden rounded-[2rem] bg-white px-12 py-6 text-xl font-heading font-bold text-background transition-all duration-300 hover:scale-[1.03] shadow-[0_0_50px_-10px_rgba(255,255,255,0.4)]"
        >
          <span className="relative z-10 flex items-center gap-3">
            Book Your Free Audit
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform transition-transform text-background group-hover:translate-x-1">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
          <span className="absolute inset-0 z-0 h-full w-full bg-gray-200 -translate-x-full transition-transform duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:translate-x-0" />
        </a>
      </div>
    </section>
  );
}
