
import React from 'react';
import { VolumeSlider } from './VolumeSlider.tsx';
import { ModeToggle } from './ModeToggle.tsx';
import { VolumeType, VolumeState, SoundMode } from './types.ts';
import { Settings2 } from 'lucide-react';

interface VolumePanelProps {
  isVisible: boolean;
  isExpanded: boolean;
  volumes: VolumeState;
  soundMode: SoundMode;
  onVolumeChange: (type: VolumeType, value: number) => void;
  onModeChange: (mode: SoundMode) => void;
  onToggleExpand: () => void;
  onClose: () => void;
}

export const VolumePanel: React.FC<VolumePanelProps> = ({ 
  isVisible, 
  isExpanded, 
  volumes, 
  soundMode,
  onVolumeChange, 
  onModeChange,
  onToggleExpand,
}) => {
  return (
    <div 
      className={`fixed right-6 top-1/2 -translate-y-1/2 transition-all duration-500 cubic-bezier(0.34, 1.56, 0.64, 1) z-50 flex items-center gap-4
        ${isVisible ? 'translate-x-0 opacity-100 scale-100' : 'translate-x-[120%] opacity-0 scale-95 pointer-events-none'}
      `}
    >
      {isExpanded && (
        <div className="flex bg-neutral-900/80 backdrop-blur-3xl border border-white/10 rounded-[40px] p-6 gap-6 shadow-2xl animate-in fade-in slide-in-from-right-10 duration-500">
           <VolumeSlider type={VolumeType.NOTIFICATION} value={volumes[VolumeType.NOTIFICATION]} onChange={onVolumeChange} />
           <VolumeSlider type={VolumeType.RING} value={volumes[VolumeType.RING]} onChange={onVolumeChange} />
           <VolumeSlider type={VolumeType.ALARM} value={volumes[VolumeType.ALARM]} onChange={onVolumeChange} />
        </div>
      )}

      <div className="flex flex-col gap-3">
        <div className="bg-neutral-900/80 backdrop-blur-3xl border border-white/10 rounded-[40px] p-3 shadow-2xl flex flex-col items-center gap-3">
          <ModeToggle mode={soundMode} onModeChange={onModeChange} />
          <div className="w-full h-[1px] bg-white/10 my-1" />
          <VolumeSlider 
            type={VolumeType.MEDIA} 
            value={volumes[VolumeType.MEDIA]} 
            onChange={onVolumeChange} 
            isCompact
          />
          <div className="w-full h-[1px] bg-white/10 my-1" />
          <button 
            onClick={onToggleExpand}
            className={`p-3 rounded-2xl transition-all duration-300 ${isExpanded ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20' : 'text-white/60 hover:bg-white/10'}`}
          >
            <Settings2 className={`w-5 h-5 transition-transform duration-500 ${isExpanded ? 'rotate-90' : 'rotate-0'}`} />
          </button>
        </div>
      </div>
    </div>
  );
};
