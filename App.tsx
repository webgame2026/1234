import React, { useState, useEffect, useCallback, useRef } from 'react';
import { VolumePanel } from './VolumePanel.tsx';
import { PermissionGate } from './PermissionGate.tsx';
import { VolumeType, VolumeState, SoundMode } from './types.ts';
import { AUTO_HIDE_TIMEOUT } from './constants.tsx';
import { 
  Volume2, 
  Layers, 
  Settings, 
  Download,
  CheckCircle2,
  Loader2,
  X,
  Smartphone
} from 'lucide-react';

const INITIAL_VOLUMES: VolumeState = {
  [VolumeType.MEDIA]: 65,
  [VolumeType.CALL]: 80,
  [VolumeType.RING]: 100,
  [VolumeType.ALARM]: 40,
  [VolumeType.NOTIFICATION]: 50,
};

// Types for PWA Install Prompt
interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
  prompt(): Promise<void>;
}

const App: React.FC = () => {
  const [volumes, setVolumes] = useState<VolumeState>(INITIAL_VOLUMES);
  const [soundMode, setSoundMode] = useState<SoundMode>(SoundMode.RING);
  const [isPanelVisible, setIsPanelVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [hasPermissions, setHasPermissions] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installState, setInstallState] = useState<'idle' | 'installing' | 'success'>('idle');
  const [showToast, setShowToast] = useState(false);
  
  const autoHideTimer = useRef<number | null>(null);

  const resetAutoHideTimer = useCallback(() => {
    if (autoHideTimer.current) {
      window.clearTimeout(autoHideTimer.current);
    }
    autoHideTimer.current = window.setTimeout(() => {
      setIsPanelVisible(false);
      setIsExpanded(false);
    }, AUTO_HIDE_TIMEOUT);
  }, []);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      // Prevent Chrome 76 and earlier from automatically showing the prompt
      e.preventDefault();
      // Stash the event so it can be triggered later.
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    
    // Check if app is already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setInstallState('success');
    }

    // Listener for appinstalled event
    window.addEventListener('appinstalled', () => {
      setInstallState('success');
      setDeferredPrompt(null);
      console.log('PWA was installed');
    });

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', () => {});
    };
  }, []);

  const handleVolumeChange = (type: VolumeType, value: number) => {
    setVolumes(prev => ({ ...prev, [type]: value }));
    resetAutoHideTimer();
  };

  const handleModeChange = (mode: SoundMode) => {
    setSoundMode(mode);
    resetAutoHideTimer();
    
    if (mode === SoundMode.SILENT || mode === SoundMode.VIBRATE) {
      setVolumes(prev => ({ ...prev, [VolumeType.RING]: 0, [VolumeType.NOTIFICATION]: 0 }));
    } else {
      setVolumes(prev => ({ ...prev, [VolumeType.RING]: 100, [VolumeType.NOTIFICATION]: 50 }));
    }
  };

  const triggerPanel = () => {
    setIsPanelVisible(true);
    resetAutoHideTimer();
  };

  const toggleExpand = () => {
    setIsExpanded(prev => !prev);
    resetAutoHideTimer();
  };

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      // Manual fallback instructions if prompt is not available
      alert("To install, tap the three dots (menu) in your browser and select 'Install app' or 'Add to Home screen'.");
      return;
    }

    setInstallState('installing');
    
    // Trigger the real system install prompt
    try {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      
      if (outcome === 'accepted') {
        setInstallState('success');
        setShowToast(true);
        setTimeout(() => setShowToast(false), 5000);
      } else {
        setInstallState('idle');
      }
    } catch (err) {
      console.error('Prompt failed', err);
      setInstallState('idle');
    }
    
    setDeferredPrompt(null);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!hasPermissions) return;
      if (e.key === 'ArrowUp') {
        triggerPanel();
        handleVolumeChange(VolumeType.MEDIA, Math.min(100, volumes[VolumeType.MEDIA] + 5));
      } else if (e.key === 'ArrowDown') {
        triggerPanel();
        handleVolumeChange(VolumeType.MEDIA, Math.max(0, volumes[VolumeType.MEDIA] - 5));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [volumes, hasPermissions]);

  if (!hasPermissions) {
    return <PermissionGate onPermissionsGranted={() => setHasPermissions(true)} />;
  }

  return (
    <div className="relative w-full h-screen bg-neutral-950 text-white overflow-hidden flex flex-col items-center justify-center">
      {/* Background gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-900 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-purple-900 rounded-full blur-[150px]" />
      </div>

      <div className="z-10 text-center space-y-8 max-w-2xl px-8">
        <header className="space-y-4 animate-in fade-in zoom-in duration-700">
          <div className="inline-flex items-center justify-center p-5 bg-white/5 border border-white/10 rounded-[2.5rem] mb-4 shadow-xl">
            <Layers className="w-14 h-14 text-blue-500" />
          </div>
          <h1 className="text-6xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-500">
            DroidVol <span className="text-blue-500">Elite</span>
          </h1>
          <p className="text-xl text-neutral-400 font-medium leading-relaxed max-w-lg mx-auto">
            Android 15 system controls on your phone. 
            Real-time synchronization and Material You design.
          </p>
        </header>

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <button 
            onClick={triggerPanel}
            className="group relative px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-[2rem] font-bold transition-all hover:scale-105 active:scale-95 flex items-center gap-3 shadow-2xl shadow-blue-600/20"
          >
            <Volume2 className="w-5 h-5" />
            Pop Up Controller
          </button>
          
          <button 
            onClick={handleInstallClick}
            disabled={installState === 'success' && !deferredPrompt}
            className={`px-8 py-4 rounded-[2rem] font-bold transition-all flex items-center gap-3 backdrop-blur-sm 
              ${installState === 'success' 
                ? 'bg-emerald-600/20 border-emerald-500/30 text-emerald-400' 
                : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-2xl shadow-emerald-600/20'}
              disabled:opacity-80`}
          >
            {installState === 'installing' ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Prompting...
              </>
            ) : installState === 'success' ? (
              <>
                <Smartphone className="w-5 h-5" />
                App Installed
              </>
            ) : (
              <>
                <Download className="w-5 h-5" />
                Install on Android
              </>
            )}
          </button>

          <button 
            onClick={() => setHasPermissions(false)}
            className="px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 rounded-[2rem] font-bold transition-all flex items-center gap-3 backdrop-blur-sm"
          >
            <Settings className="w-5 h-5" />
            System Setup
          </button>
        </div>
      </div>

      {/* Success Toast */}
      <div className={`fixed bottom-24 left-1/2 -translate-x-1/2 z-[110] transition-all duration-500 
        ${showToast ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95 pointer-events-none'}
      `}>
        <div className="bg-neutral-900 border border-white/10 px-6 py-4 rounded-full flex items-center gap-3 shadow-2xl">
          <div className="bg-emerald-500 rounded-full p-1">
            <CheckCircle2 className="w-4 h-4 text-white" />
          </div>
          <span className="text-sm font-medium">Installation successful! Check your home screen.</span>
          <button onClick={() => setShowToast(false)} className="ml-2 text-white/40 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div 
        onClick={triggerPanel}
        className={`fixed right-0 top-1/2 -translate-y-1/2 w-2 h-24 bg-blue-500/40 hover:bg-blue-500/80 cursor-pointer rounded-l-full transition-all duration-300 backdrop-blur-md border border-white/10 border-r-0 z-40 group hover:w-3
          ${isPanelVisible ? 'opacity-0 scale-y-50 translate-x-full' : 'opacity-100 scale-y-100 translate-x-0'}
        `}
      >
        <div className="absolute right-2 top-1/2 -translate-y-1/2 text-blue-300 opacity-0 group-hover:opacity-100 transition-opacity">
           <Volume2 className="w-4 h-4" />
        </div>
      </div>

      <VolumePanel 
        isVisible={isPanelVisible}
        isExpanded={isExpanded}
        volumes={volumes}
        soundMode={soundMode}
        onVolumeChange={handleVolumeChange}
        onModeChange={handleModeChange}
        onToggleExpand={toggleExpand}
        onClose={() => setIsPanelVisible(false)}
      />
    </div>
  );
};

export default App;