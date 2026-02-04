
import React, { useState, useEffect, useRef } from 'react';
import { VolumeType } from './types.ts';
import { VOLUME_CONFIGS } from './constants.tsx';

interface VolumeSliderProps {
  type: VolumeType;
  value: number;
  onChange: (type: VolumeType, value: number) => void;
  isCompact?: boolean;
}

export const VolumeSlider: React.FC<VolumeSliderProps> = ({ type, value, onChange, isCompact = false }) => {
  const config = VOLUME_CONFIGS[type];
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  const handleUpdate = (clientY: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const height = rect.height;
    const y = Math.max(0, Math.min(height, clientY - rect.top));
    const percentage = 100 - (y / height) * 100;
    onChange(type, Math.round(percentage));
  };

  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    handleUpdate(e.clientY);
  };

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (isDragging) handleUpdate(e.clientY);
    };
    const onMouseUp = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [isDragging]);

  return (
    <div className={`flex flex-col items-center gap-3 ${isCompact ? 'w-12' : 'w-16'}`}>
      <div 
        ref={sliderRef}
        className="relative h-48 w-full bg-white/10 backdrop-blur-md rounded-3xl overflow-hidden cursor-pointer touch-none"
        onMouseDown={onMouseDown}
      >
        <div 
          className={`absolute bottom-0 left-0 right-0 ${config.color} transition-all duration-75 ease-out`}
          style={{ height: `${value}%`, opacity: isDragging ? 0.9 : 0.7 }}
        />
        <div className="absolute bottom-4 left-0 right-0 flex justify-center text-white mix-blend-difference pointer-events-none">
          {config.icon}
        </div>
      </div>
      {!isCompact && (
        <span className="text-[10px] font-medium text-white/60 uppercase tracking-widest">{type}</span>
      )}
    </div>
  );
};
