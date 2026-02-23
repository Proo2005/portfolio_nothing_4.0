"use client";

import React, { useState, useEffect } from 'react';
import Navbar from '@/app/components/Navbar';
import { 
  Zap, 
  Cpu, 
  Layers, 
  Activity, 
  Box, 
  ChevronRight, 
  Power,
  RefreshCw
} from 'lucide-react';

export default function PlaygroundPage() {
  const [isInitialized, setIsInitialized] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [activeModules, setActiveModules] = useState<string[]>([]);

  const name = "PRODIPTA"; // Your identification string

  const handleInitialize = () => {
    setIsInitialized(true);
    let prog = 0;
    const interval = setInterval(() => {
      prog += 5;
      setLoadingProgress(prog);
      if (prog >= 100) clearInterval(interval);
    }, 50);
  };

  const toggleModule = (mod: string) => {
    setActiveModules(prev => 
      prev.includes(mod) ? prev.filter(m => m !== mod) : [...prev, mod]
    );
  };

  return (
    <main className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-mono relative overflow-hidden">
      <Navbar />
      
      {/* --- NOTHING GRID OVERLAY --- */}
      <div className="fixed inset-0 opacity-10 pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <div className="max-w-6xl mx-auto px-6 pt-32 pb-20 relative z-10">
        
        {/* TOP STATUS BAR */}
        <div className="flex justify-between items-center mb-16 border-b border-zinc-900 pb-8">
          <div className="space-y-1">
            <p className="text-[10px] tracking-[0.5em] text-zinc-600 uppercase">Hardware_Environment_v.1.0</p>
            <h1 className="text-4xl font-bold tracking-tighter uppercase">{name}_LABS<span className="animate-glyph-blink">_</span></h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-[9px] text-zinc-700 uppercase">Power_Status</p>
              <p className={`text-[10px] uppercase ${isInitialized ? 'text-white' : 'text-zinc-800'}`}>
                {isInitialized ? 'Active' : 'Standby'}
              </p>
            </div>
            <div className={`w-3 h-3 rounded-full ${isInitialized ? 'bg-red-600 shadow-[0_0_10px_red]' : 'bg-zinc-900'}`} />
          </div>
        </div>

        {!isInitialized ? (
          /* INITIALIZATION GATE */
          <div className="flex flex-col items-center justify-center py-40 space-y-10">
            <div className="relative group cursor-pointer" onClick={handleInitialize}>
              <div className="absolute -inset-10 border border-zinc-900 rounded-full animate-pulse group-hover:border-zinc-700 transition-colors" />
              <div className="w-32 h-32 border border-white flex items-center justify-center rounded-full group-hover:bg-white group-hover:text-black transition-all duration-500">
                <Power size={32} />
              </div>
            </div>
            <p className="text-[10px] tracking-[0.6em] text-zinc-600 uppercase animate-pulse">Touch_To_Initialize_System</p>
          </div>
        ) : (
          /* PLAYGROUND INTERFACE */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            
            {/* COLUMN 1: SYSTEM CORE */}
            <div className="space-y-8">
              <div className="p-8 border border-zinc-900 bg-zinc-950/40 backdrop-blur-md relative overflow-hidden">
                <div className="flex justify-between items-start mb-12">
                  <Cpu size={24} className="text-zinc-500" />
                  <span className="text-[9px] text-zinc-700 font-bold uppercase tracking-widest">ID_CORE_001</span>
                </div>
                <div className="space-y-4">
                  <h3 className="text-sm uppercase tracking-widest text-zinc-400">Loading_Sequence</h3>
                  <div className="h-1 w-full bg-zinc-900 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-white transition-all duration-300" 
                      style={{ width: `${loadingProgress}%` }} 
                    />
                  </div>
                  <p className="text-[9px] text-zinc-700 uppercase tracking-widest">{loadingProgress}% CALIBRATED</p>
                </div>
              </div>

              {/* Toggle Modules */}
              <div className="grid grid-cols-2 gap-2">
                {['GLYPH', 'NEURAL', 'VISION', 'LOGIC'].map((mod) => (
                  <button 
                    key={mod}
                    onClick={() => toggleModule(mod)}
                    className={`p-4 border transition-all text-[10px] uppercase tracking-widest ${
                      activeModules.includes(mod) 
                      ? 'bg-white text-black border-white' 
                      : 'border-zinc-900 text-zinc-600 hover:border-zinc-700'
                    }`}
                  >
                    {mod}
                  </button>
                ))}
              </div>
            </div>

            {/* COLUMN 2: VISUALIZER */}
            <div className="md:col-span-2 space-y-8">
              <div className="border border-zinc-900 bg-black h-[400px] relative overflow-hidden flex items-center justify-center group">
                {/* Simulated Waveform / Grid */}
                <div className="absolute inset-0 opacity-20 pointer-events-none">
                  {activeModules.includes('GLYPH') && (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#fff_1px,_transparent_1px)] bg-[size:20px_20px] animate-pulse" />
                  )}
                </div>

                {activeModules.length === 0 ? (
                  <p className="text-[10px] tracking-[0.4em] text-zinc-800 uppercase italic">Awaiting_Module_Input...</p>
                ) : (
                  <div className="text-center space-y-6 z-10">
                    <div className="flex justify-center gap-4">
                      {activeModules.map(m => (
                        <div key={m} className="w-1 h-12 bg-white animate-glyph-pulse shadow-[0_0_10px_white]" />
                      ))}
                    </div>
                    <p className="text-xs tracking-[1em] text-white uppercase ml-4">{activeModules.join(' + ')}</p>
                  </div>
                )}

                {/* Corner Accents */}
                <div className="absolute top-4 left-4 text-[8px] text-zinc-800 tracking-widest">POS_22.5726_N</div>
                <div className="absolute bottom-4 right-4 text-[8px] text-zinc-800 tracking-widest">RES_64.8_KG</div>
              </div>

              {/* Footer Specs */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                 {[
                   { label: 'Uptime', val: '00:04:12', icon: <RefreshCw size={12}/> },
                   { label: 'Latency', val: '12ms', icon: <Activity size={12}/> },
                   { label: 'Layers', val: '04', icon: <Layers size={12}/> },
                   { label: 'Buffer', val: 'Ready', icon: <Box size={12}/> }
                 ].map((spec, i) => (
                   <div key={i} className="p-4 border border-zinc-900 bg-zinc-950/20">
                     <div className="text-zinc-700 mb-2">{spec.icon}</div>
                     <p className="text-[8px] text-zinc-600 uppercase tracking-widest">{spec.label}</p>
                     <p className="text-[10px] text-zinc-300 uppercase">{spec.val}</p>
                   </div>
                 ))}
              </div>
            </div>

          </div>
        )}
      </div>

      <style jsx global>{`
        @keyframes glyph-pulse {
          0%, 100% { transform: scaleY(1); opacity: 0.5; }
          50% { transform: scaleY(1.5); opacity: 1; }
        }
        .animate-glyph-pulse {
          animation: glyph-pulse 1.5s ease-in-out infinite;
        }
      `}</style>
    </main>
  );
}