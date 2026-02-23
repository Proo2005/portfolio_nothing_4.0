"use client";

import React, { useState, useEffect, useRef } from 'react';
import Navbar from '@/app/components/Navbar';
import { 
  Lock, 
  Settings, 
  Activity, 
  Database, 
  Terminal as TerminalIcon,
  RefreshCcw,
  Power,
  ChevronRight,
  Eye,
  EyeOff,
  ShieldAlert,
  Fingerprint
} from 'lucide-react';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);
  const [bootLog, setBootLog] = useState<string[]>([]);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Scroll terminal to bottom
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [bootLog]);

  // Handle Login Logic
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const securePass = process.env.NEXT_PUBLIC_ADMIN_PASSWORD;

    if (password === securePass) {
      setIsAuthenticated(true);
      setError(false);
      triggerBootSequence();
    } else {
      setError(true);
      setPassword('');
    }
  };

  // Terminal Boot Sequence
  const triggerBootSequence = () => {
    const logs = [
      "ESTABLISHING_SECURE_CONNECTION...",
      "HANDSHAKE_COMPLETE // TLS_1.3",
      "MOUNTING_DRIVE_A: /PRODIPTA_CORE",
      "FETCHING_METRICS_FROM_GH_API...",
      "ADMIN_LEVEL_ACCESS: GRANTED",
      "WELCOME_BACK_PRODIPTA"
    ];
    logs.forEach((log, i) => {
      setTimeout(() => {
        setBootLog(prev => [...prev, `> ${log}`]);
      }, i * 500);
    });
  };

  // --- 1. LOCK SCREEN INTERFACE ---
  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-mono flex flex-col items-center justify-center p-6">
        <Navbar />
        <div className="fixed inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-0" />
        
        <div className="w-full max-w-sm space-y-12 relative z-10">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-20 h-20 border border-zinc-900 rounded-full relative group">
                <Fingerprint size={28} className={`transition-all duration-700 ${error ? 'text-red-600 scale-110' : 'text-zinc-700 group-hover:text-white'}`} />
                <div className="absolute inset-0 border border-white opacity-0 group-hover:opacity-10 rounded-full animate-ping" />
            </div>
            <div className="space-y-1">
              <h1 className="text-[10px] tracking-[0.6em] uppercase text-zinc-500">System_Lock_v2</h1>
              <p className="text-[8px] tracking-[0.2em] uppercase opacity-30">Encrypted_Path: {typeof window !== 'undefined' ? window.location.hostname : 'localhost'}</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-10">
            <div className="relative group">
              <input 
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="ENTER_PASSCODE"
                className={`w-full bg-transparent border-b py-4 text-center tracking-[1.2em] outline-none transition-all duration-700 font-bold
                  ${error ? 'border-red-600 text-red-500' : 'border-zinc-900 focus:border-white text-white'}
                `}
                autoFocus
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 top-1/2 -translate-y-1/2 text-zinc-800 hover:text-zinc-500 transition-colors"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <button 
              type="submit"
              className="w-full py-4 border border-zinc-800 flex items-center justify-center gap-4 group hover:bg-white hover:text-black transition-all duration-700"
            >
              <span className="text-[11px] tracking-[0.5em] font-bold uppercase">Authorize_User</span>
              <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
      </main>
    );
  }

  // --- 2. AUTHENTICATED DASHBOARD ---
  return (
    <main className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-mono relative overflow-x-hidden">
      <Navbar />
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-0" />
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:30px_30px]" />

      <div className="max-w-6xl mx-auto px-6 pt-32 pb-20 relative z-10">
        
        {/* Status Alert Banner */}
        <div className="mb-12 p-4 border border-zinc-900 bg-zinc-950/40 backdrop-blur-md flex items-center justify-between">
          <div className="flex items-center gap-3 text-zinc-500">
            <ShieldAlert size={16} className="text-zinc-200" />
            <span className="text-[10px] tracking-[0.3em] uppercase italic font-bold text-zinc-300">Session_Active: root@prodipta_core</span>
          </div>
          <button 
            onClick={() => window.location.reload()} 
            className="text-[9px] border border-zinc-800 px-3 py-1 hover:bg-red-600 hover:border-red-600 transition-all uppercase tracking-widest"
          >
            End_Session
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Controls Column */}
          <div className="space-y-6">
            <div className="p-8 border border-zinc-900 bg-zinc-950/50 space-y-8">
              <h2 className="text-[10px] tracking-[0.4em] text-zinc-600 uppercase flex items-center gap-2 border-b border-zinc-900 pb-2">
                <Settings size={14} /> Module_Controls
              </h2>
              
              <div className="flex justify-between items-center group">
                <span className="text-[11px] uppercase tracking-widest text-zinc-500 group-hover:text-white transition-colors">Portfolio_Visibility</span>
                <div className="w-10 h-5 bg-white rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-3 h-3 bg-black rounded-full" />
                </div>
              </div>

              <div className="flex justify-between items-center group opacity-40">
                <span className="text-[11px] uppercase tracking-widest text-zinc-500">Dev_Mode</span>
                <div className="w-10 h-5 bg-zinc-800 rounded-full relative cursor-not-allowed">
                  <div className="absolute left-1 top-1 w-3 h-3 bg-zinc-600 rounded-full" />
                </div>
              </div>
            </div>

            <div className="p-8 border border-zinc-900 bg-zinc-950/50 space-y-6">
               <h2 className="text-[10px] tracking-[0.4em] text-zinc-600 uppercase flex items-center gap-2 border-b border-zinc-900 pb-2">
                 <Activity size={14} /> Telemetry
               </h2>
               <div className="space-y-5">
                 <div className="space-y-2">
                   <div className="flex justify-between text-[9px] uppercase text-zinc-700">
                     <span>Core_Load</span>
                     <span>14%</span>
                   </div>
                   <div className="h-[2px] w-full bg-zinc-900">
                     <div className="h-full bg-white w-[14%]" />
                   </div>
                 </div>
                 <div className="space-y-2">
                   <div className="flex justify-between text-[9px] uppercase text-zinc-700">
                     <span>Resource_Pool</span>
                     <span>64.8GB / 100GB</span>
                   </div>
                   <div className="h-[2px] w-full bg-zinc-900">
                     <div className="h-full bg-white w-[64.8%]" />
                   </div>
                 </div>
               </div>
            </div>
          </div>

          {/* Terminal Console Column */}
          <div className="md:col-span-2 space-y-6">
            <div className="border border-zinc-900 bg-black min-h-[450px] flex flex-col relative overflow-hidden group shadow-2xl">
              <div className="bg-zinc-900/40 px-6 py-3 flex justify-between items-center border-b border-zinc-900">
                <div className="flex items-center gap-2">
                  <TerminalIcon size={14} className="text-zinc-600" />
                  <span className="text-[10px] tracking-[0.4em] uppercase text-zinc-400">Main_Console_v.2.0.26</span>
                </div>
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-zinc-800" />
                  <div className="w-2 h-2 rounded-full bg-zinc-800" />
                  <div className="w-2 h-2 rounded-full bg-zinc-800" />
                </div>
              </div>
              
              <div className="p-8 font-mono text-[12px] space-y-3 overflow-y-auto max-h-[380px] custom-scrollbar">
                {bootLog.map((log, i) => (
                  <p key={i} className="text-zinc-400 leading-relaxed">
                    <span className="text-zinc-800 mr-4 tracking-tighter">[{new Date().toLocaleTimeString()}]</span>
                    {log}
                  </p>
                ))}
                <div className="flex items-center gap-2 pt-2">
                  <span className="text-white animate-pulse">●</span>
                  <input 
                    type="text" 
                    placeholder="WAITING_FOR_INPUT..." 
                    className="bg-transparent outline-none w-full text-white placeholder:text-zinc-900 uppercase tracking-widest text-[11px]"
                  />
                </div>
                <div ref={terminalEndRef} />
              </div>

              {/* Scanning Laser Effect */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-white/[0.03] to-transparent h-32 w-full animate-[scan_8s_linear_infinite]" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="p-6 border border-zinc-900 bg-zinc-950/50 flex items-center justify-between">
                 <div className="space-y-1">
                   <p className="text-[9px] tracking-[0.3em] text-zinc-600 uppercase">Database_Pool</p>
                   <p className="text-sm font-bold uppercase tracking-tighter">DB_CLUSTER_READY</p>
                 </div>
                 <Database size={20} className="text-zinc-800" />
               </div>
               <div className="p-6 border border-zinc-900 bg-zinc-950/50 flex items-center justify-between">
                 <div className="space-y-1">
                   <p className="text-[9px] tracking-[0.3em] text-zinc-600 uppercase">System_State</p>
                   <p className="text-sm font-bold uppercase tracking-tighter">Verified_Stable</p>
                 </div>
                 <Power size={20} className="text-zinc-800" />
               </div>
            </div>
          </div>

        </div>

        <footer className="mt-20 border-t border-zinc-900 pt-8 flex justify-between items-center opacity-10 text-[9px] tracking-[0.6em] uppercase">
          <p>Auth: SESSION_UID_X294</p>
          <div className="flex gap-4">
            <span>22.5726° N</span>
            <span>88.3639° E</span>
          </div>
        </footer>
      </div>

      <style jsx global>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(500%); }
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #18181b;
        }
      `}</style>
    </main>
  );
}