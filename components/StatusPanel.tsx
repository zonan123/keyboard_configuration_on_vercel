
import React from 'react';

interface StatusPanelProps {
  cursorX: number;
  cursorY: number;
}

const StatusPanel: React.FC<StatusPanelProps> = ({ cursorX, cursorY }) => {
  return (
    <div className="mt-12 w-full flex justify-between items-end">
      <div className="flex gap-16 border-l border-white/10 pl-8">
        <div className="flex flex-col">
          <span className="text-[9px] text-slate-600 font-bold uppercase tracking-[0.2em] mb-1">Cursor Pos</span>
          <span className="text-primary font-mono text-xs tracking-wider">
            {cursorX.toString().padStart(4, '0')} : {cursorY.toString().padStart(4, '0')} PX
          </span>
        </div>
        <div className="flex flex-col">
          <span className="text-[9px] text-slate-600 font-bold uppercase tracking-[0.2em] mb-1">Mapping Mode</span>
          <span className="text-primary font-mono text-xs tracking-wider">REAL-TIME OVERRIDE</span>
        </div>
      </div>

      <div className="flex flex-col items-end gap-2">
        <div className="flex items-center gap-4 text-right">
          <div className="space-y-0.5">
            <p className="text-[10px] text-white/80 font-bold uppercase tracking-widest">DRAG-DROP ENGINE</p>
            <p className="text-[8px] text-primary/50 uppercase">Collision Detection Enabled</p>
          </div>
          <div className="h-8 w-[1px] bg-white/10"></div>
          <div className="size-10 rounded border border-primary/20 flex items-center justify-center bg-primary/5 tech-glow">
            <span className="material-symbols-outlined text-primary text-xl">settings_input_hdmi</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatusPanel;
