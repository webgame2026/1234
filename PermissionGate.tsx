import React from 'react';
import { ShieldCheck, ToggleRight, ToggleLeft, Layers, Volume2, ArrowRight } from 'lucide-react';

interface PermissionGateProps {
  onPermissionsGranted: () => void;
}

export const PermissionGate: React.FC<PermissionGateProps> = ({ onPermissionsGranted }) => {
  const [overlayGranted, setOverlayGranted] = React.useState(false);
  const [volumeGranted, setVolumeGranted] = React.useState(false);

  const allGranted = overlayGranted && volumeGranted;

  return (
    <div className="fixed inset-0 z-[100] bg-neutral-950 flex items-center justify-center p-6 animate-in fade-in duration-500">
      <div className="max-w-md w-full space-y-8 text-center">
        <div className="space-y-4">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600/10 rounded-3xl border border-blue-500/20">
            <ShieldCheck className="w-10 h-10 text-blue-500" />
          </div>
          <h2 className="text-3xl font-bold">System Setup</h2>
          <p className="text-neutral-400">DroidVol requires system-level access to provide the floating controller experience.</p>
        </div>

        <div className="space-y-4">
          {/* Permission Item 1 */}
          <div 
            onClick={() => setOverlayGranted(!overlayGranted)}
            className={`p-5 rounded-3xl border transition-all cursor-pointer flex items-center justify-between group
              ${overlayGranted ? 'bg-blue-500/10 border-blue-500/30' : 'bg-white/5 border-white/10 hover:border-white/20'}
            `}
          >
            <div className="flex items-center gap-4 text-left">
              <div className={`p-3 rounded-2xl ${overlayGranted ? 'bg-blue-500 text-white' : 'bg-neutral-800 text-neutral-400'}`}>
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-semibold text-white">Display over other apps</h4>
                <p className="text-xs text-neutral-500">Allows the volume bar to appear on top of any app.</p>
              </div>
            </div>
            {overlayGranted ? (
              <ToggleRight className="w-8 h-8 text-blue-500" />
            ) : (
              <ToggleLeft className="w-8 h-8 text-neutral-600" />
            )}
          </div>

          {/* Permission Item 2 */}
          <div 
            onClick={() => setVolumeGranted(!volumeGranted)}
            className={`p-5 rounded-3xl border transition-all cursor-pointer flex items-center justify-between group
              ${volumeGranted ? 'bg-green-500/10 border-green-500/30' : 'bg-white/5 border-white/10 hover:border-white/20'}
            `}
          >
            <div className="flex items-center gap-4 text-left">
              <div className={`p-3 rounded-2xl ${volumeGranted ? 'bg-green-500 text-white' : 'bg-neutral-800 text-neutral-400'}`}>
                <Volume2 className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-semibold text-white">Modify System Settings</h4>
                <p className="text-xs text-neutral-500">Required to adjust Media, Ring, and Alarm volumes.</p>
              </div>
            </div>
            {volumeGranted ? (
              <ToggleRight className="w-8 h-8 text-green-500" />
            ) : (
              <ToggleLeft className="w-8 h-8 text-neutral-600" />
            )}
          </div>
        </div>

        <button
          disabled={!allGranted}
          onClick={onPermissionsGranted}
          className={`w-full py-5 rounded-[2rem] font-bold text-lg flex items-center justify-center gap-2 transition-all
            ${allGranted 
              ? 'bg-blue-600 text-white shadow-2xl shadow-blue-600/40 hover:scale-[1.02] active:scale-95' 
              : 'bg-neutral-800 text-neutral-500 cursor-not-allowed'}
          `}
        >
          Continue to App
          <ArrowRight className="w-5 h-5" />
        </button>

        <p className="text-[10px] text-neutral-600 uppercase tracking-widest font-bold">
          Simulated Android System Permissions
        </p>
      </div>
    </div>
  );
};