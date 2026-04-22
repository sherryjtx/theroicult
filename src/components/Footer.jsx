import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#050505] rounded-t-[4rem] px-8 py-16 mt-20 text-white/50 font-body relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
        
        <div className="flex flex-col gap-4">
          <h4 className="font-heading font-bold text-2xl text-white uppercase tracking-wider">The ROI Cult</h4>
          <p className="max-w-sm text-sm">Engineered for pure revenue growth. Stop playing the guessing game and start scaling systematically.</p>
        </div>

        <div className="grid grid-cols-2 gap-8 text-sm">
          <div className="flex flex-col gap-2">
            <a href="#features" className="hover:text-white transition-colors">Metrics</a>
            <a href="#philosophy" className="hover:text-white transition-colors">Philosophy</a>
            <a href="#protocol" className="hover:text-white transition-colors">Protocol</a>
            <a href="#book" className="hover:text-white transition-colors">Book Audit</a>
          </div>
          <div className="flex flex-col gap-2">
            <a href="https://www.instagram.com/theroi.cult/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-2">Instagram</a>
            <a href="mailto:mail@theroicult.com" className="hover:text-white transition-colors flex items-center gap-2">mail@theroicult.com</a>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 flex justify-between items-center text-xs">
        <p>&copy; {new Date().getFullYear()} The ROI Cult. All rights reserved.</p>
        
        <div className="flex items-center gap-2 font-mono text-[#4ade80]">
          <span className="w-2 h-2 rounded-full bg-[#4ade80] animate-pulse" />
          SYSTEM OPERATIONAL
        </div>
      </div>
    </footer>
  );
}
