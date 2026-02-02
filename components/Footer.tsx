
import React from 'react';

const Footer: React.FC = () => {
  return (
    <>
      <div className="fixed bottom-10 left-10 pointer-events-none">
        <div className="text-[9px] font-mono text-slate-700 uppercase space-y-2 border-l border-slate-800 pl-4">
          <p>LATENCY: 0.125ms</p>
          <p>JITTER: ±0.001</p>
          <p>PACKET: ENCRYPTED</p>
        </div>
      </div>
      
      <div className="fixed bottom-10 right-10 pointer-events-none text-right">
        <div className="text-[9px] font-mono text-slate-700 uppercase space-y-1 mb-3">
          <p>V-CORE MAPPING INTERFACE</p>
          <p>BUILD: 2024.03.X</p>
        </div>
        <div className="w-48 h-1 bg-slate-900 overflow-hidden relative">
          <div className="absolute top-0 left-0 h-full bg-primary/40 w-full animate-pulse shadow-[0_0_10px_rgba(0,212,255,0.3)]"></div>
          <div className="absolute top-0 left-0 h-full bg-primary/20 w-1/3 translate-x-[200%] animate-[shimmer_2s_infinite]"></div>
        </div>
      </div>
      
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>
    </>
  );
};

export default Footer;
