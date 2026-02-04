
import React from 'react';
import { Bell, BellOff, Smartphone } from 'lucide-react';
import { SoundMode } from './types.ts';

interface ModeToggleProps {
  mode: SoundMode;
  onModeChange: (mode: SoundMode) => void;
}

export const ModeToggle: React.FC<ModeToggleProps> = ({ mode, onModeChange }) => {
  const getNextMode = () => {
    if (mode === SoundMode.RING) return SoundMode.VIBRATE;
    if (mode === SoundMode.VIBRATE) return SoundMode.SILENT;
    return SoundMode.RING;
  };

  const getIcon = () => {
    switch (mode) {
      case SoundMode.RING: return <Bell className="w-5 h-5" />;
      case SoundMode.VIBRATE: return <Smartphone className="w-5 h-5 animate-bounce" style={{ animationDuration: '0.5s' }} />;
      case SoundMode.SILENT: return <BellOff className="w-5 h-5" />;
    }
  };

  const getColorClass = () => {
    switch (mode) {
      case SoundMode.RING: return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case SoundMode.VIBRATE: return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case SoundMode.SILENT: return 'bg-red-500/20 text-red-400 border-red-500/30';
    }
  };

  return (
    <button
      onClick={() => onModeChange(getNextMode())}
      className={`p-3 rounded-2xl border transition-all duration-300 flex items-center justify-center ${getColorClass()} hover:scale-105 active:scale-90`}
      title={`Current Mode: ${mode}`}
    >
      {getIcon()}
    </button>
  );
};
