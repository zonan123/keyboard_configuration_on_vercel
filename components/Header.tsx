
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 w-full p-8 flex justify-between items-center z-50 pointer-events-none">
      <div className="pointer-events-auto flex items-center gap-4">
        <div className="size-10 text-primary">
          <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor" />
          </svg>
        </div>
        <div>
          <h1 className="text-white text-xl font-bold tracking-[0.3em] uppercase leading-none">
            CORE TECH <span className="text-primary/70">X1-M</span>
          </h1>
          <div className="flex items-center gap-2 mt-1">
            <span className="flex h-1.5 w-1.5 rounded-full bg-primary animate-pulse shadow-[0_0_8px_#38bdf8]"></span>
            <span className="text-[10px] text-slate-600 uppercase tracking-widest font-medium">System Active</span>
          </div>
        </div>
      </div>
      
      <div className="pointer-events-auto">
        <button 
          className="border border-primary/30 text-primary/80 px-6 py-2 text-[11px] font-bold uppercase tracking-[0.25em] transition-all rounded-sm hover:border-primary hover:bg-primary/10 hover:text-white"
          onClick={() => window.location.reload()}
        >
          Reset to Default
        </button>
      </div>
    </header>
  );
};

export default Header;
