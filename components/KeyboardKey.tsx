
import React from 'react';
import { KeyData } from '../types';

interface KeyboardKeyProps {
  data: KeyData;
  currentLabel: string;
  isModified: boolean;
  isDragging: boolean;
  isHovered: boolean;
  onDragStart: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

const KeyboardKey: React.FC<KeyboardKeyProps> = ({ 
  data, 
  currentLabel,
  isModified,
  isDragging, 
  isHovered, 
  onDragStart, 
  onMouseEnter, 
  onMouseLeave 
}) => {
  const { colSpan = 1, align = 'center' } = data;
  
  const getAlignmentClass = () => {
    if (align === 'left') return 'justify-start px-3';
    if (align === 'right') return 'justify-end px-3';
    return 'justify-center';
  };

  return (
    <div
      style={{ gridColumn: `span ${colSpan} / span ${colSpan}` }}
      className={`
        relative h-14 rounded-sm border transition-all duration-200 cursor-pointer flex items-center text-[10px] font-bold tracking-tighter
        ${getAlignmentClass()}
        ${isDragging ? 'opacity-20 border-white/5 bg-transparent scale-95' : 'opacity-100'}
        ${isHovered ? 'border-primary/40 bg-primary/10 shadow-[0_0_15px_rgba(56,189,248,0.1)]' : 'border-white/10 bg-white/5'}
        ${isModified && !isDragging ? 'bg-primary/5 border-primary/40 shadow-[inset_0_0_10px_rgba(56,189,248,0.1)]' : ''}
      `}
      onMouseDown={onDragStart}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* Label */}
      <span className={`
        ${isModified && !isDragging ? 'text-primary font-bold' : 'text-slate-500'}
        ${currentLabel.length > 1 ? 'uppercase text-[9px]' : 'text-xs uppercase'}
        transition-colors duration-200
      `}>
        {currentLabel}
      </span>

      {/* Subtle indicator for modified keys */}
      {isModified && !isDragging && (
        <div className="absolute bottom-1 right-1 size-1 bg-primary rounded-full shadow-[0_0_4px_#38bdf8]"></div>
      )}
    </div>
  );
};

export default KeyboardKey;
