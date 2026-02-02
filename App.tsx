
import React, { useState, useEffect, useMemo } from 'react';
import { KEYBOARD_ROWS } from './constants';
import { KeyData, MousePos } from './types';
import KeyboardKey from './components/KeyboardKey';
import Header from './components/Header';
import Footer from './components/Footer';
import StatusPanel from './components/StatusPanel';

const App: React.FC = () => {
  const [mousePos, setMousePos] = useState<MousePos>({ x: 0, y: 0 });
  const [draggingKey, setDraggingKey] = useState<KeyData | null>(null);
  const [hoveredKeyId, setHoveredKeyId] = useState<string | null>(null);
  
  // Initialize remappedKeys with default labels
  const initialLabels = useMemo(() => {
    const labels: Record<string, string> = {};
    KEYBOARD_ROWS.flat().forEach(k => {
      labels[k.id] = k.label;
    });
    return labels;
  }, []);

  const [currentLabels, setCurrentLabels] = useState<Record<string, string>>(initialLabels);
  
  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const startDrag = (key: KeyData) => {
    setDraggingKey(key);
  };

  const stopDrag = () => {
    if (draggingKey && hoveredKeyId && draggingKey.id !== hoveredKeyId) {
      setCurrentLabels(prev => {
        const draggingLabel = prev[draggingKey.id];
        const targetLabel = prev[hoveredKeyId];
        return {
          ...prev,
          [draggingKey.id]: targetLabel,
          [hoveredKeyId]: draggingLabel
        };
      });
    }
    setDraggingKey(null);
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => stopDrag();
    window.addEventListener('mouseup', handleGlobalMouseUp);
    return () => window.removeEventListener('mouseup', handleGlobalMouseUp);
  }, [draggingKey, hoveredKeyId]);

  return (
    <div 
      className="min-h-screen w-full grid-bg flex flex-col items-center justify-center p-8 relative select-none"
      onMouseMove={handleMouseMove}
    >
      <Header />

      <main className="w-full max-w-7xl relative">
        <div className="relative bg-slateTech/20 backdrop-blur-xl border border-white/5 rounded-2xl p-10 lg:p-14 tech-glow">
          <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-primary/40"></div>
          <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-primary/40"></div>
          <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-primary/40"></div>
          <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-primary/40"></div>

          <div className="flex flex-col gap-2">
            {KEYBOARD_ROWS.map((row, rowIndex) => (
              <div key={rowIndex} className="grid grid-cols-[repeat(15,minmax(0,1fr))] gap-2">
                {row.map((key) => (
                  <KeyboardKey
                    key={key.id}
                    data={key}
                    currentLabel={currentLabels[key.id]}
                    isModified={currentLabels[key.id] !== initialLabels[key.id]}
                    isDragging={draggingKey?.id === key.id}
                    isHovered={hoveredKeyId === key.id}
                    onDragStart={() => startDrag(key)}
                    onMouseEnter={() => setHoveredKeyId(key.id)}
                    onMouseLeave={() => setHoveredKeyId(null)}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        <StatusPanel cursorX={mousePos.x} cursorY={mousePos.y} />
      </main>

      <Footer />

      {draggingKey && (
        <div 
          className="fixed pointer-events-none z-[100] transition-transform duration-75"
          style={{ 
            left: mousePos.x, 
            top: mousePos.y,
            transform: `translate(-50%, -50%) rotate(-4deg) scale(1.1)`
          }}
        >
          <div className="relative flex items-center">
            <div className="absolute right-full mr-[-20px] w-64 h-12 bg-gradient-to-r from-transparent via-accent/30 to-transparent blur-xl"></div>
            
            <div className="w-16 h-16 bg-accent/30 backdrop-blur-md border border-primary/50 rounded-md flex flex-col items-center justify-center drag-preview-glow">
              <span className="text-3xl font-bold text-white drop-shadow-sm">{currentLabels[draggingKey.id]}</span>
              
              <div className="absolute -bottom-10 flex flex-col items-center">
                <span className="material-symbols-outlined text-primary text-base animate-pulse">swap_horiz</span>
                <span className="text-[9px] text-primary font-bold tracking-[0.3em] uppercase mt-1">SWAP</span>
              </div>
              
              <div className="absolute -left-4 w-4 h-[2px] bg-primary/40 blur-sm"></div>
              <div className="absolute -left-12 w-8 h-[1px] bg-primary/20 blur-sm"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
