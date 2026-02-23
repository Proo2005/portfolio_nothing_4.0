"use client";

import React, { useRef, useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import Navbar from '@/app/components/Navbar';
import { Terminal as TerminalIcon, ChevronRight, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ContactPage() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'IDLE' | 'SENDING' | 'SUCCESS' | 'ERROR'>('IDLE');
  const [logs, setLogs] = useState<string[]>(["INITIALIZING_COMM_PROTOCOL...", "READY_FOR_INPUT"]);
  
  const addLog = (msg: string) => {
    setLogs(prev => [...prev, `> ${msg}`]);
  };

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('SENDING');
    addLog("ENCRYPTING_DATA_PACKET...");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!;

    emailjs.sendForm(serviceId, templateId, form.current!, publicKey)
      .then(() => {
        setStatus('SUCCESS');
        addLog("HANDSHAKE_COMPLETE");
        addLog("TRANSMISSION_VERIFIED_BY_ADMIN");
        form.current?.reset();
        setTimeout(() => setStatus('IDLE'), 5000);
      }, (error) => {
        setStatus('ERROR');
        addLog("CRITICAL_ERROR: REMOTE_HOST_REJECTED");
      });
  };

  return (
    <main className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-mono relative overflow-hidden">
      <Navbar />
      
      {/* Background Texture */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-0" />

      <div className="max-w-4xl mx-auto px-6 pt-32 pb-20 relative z-10">
        
        {/* TERMINAL CASING */}
        <div className="border border-zinc-900 bg-zinc-950/20 backdrop-blur-sm rounded-sm overflow-hidden shadow-2xl">
          
          {/* TERMINAL HEADER */}
          <div className="bg-zinc-900/50 px-4 py-2 flex justify-between items-center border-b border-zinc-900">
            <div className="flex items-center gap-2">
              <TerminalIcon size={14} className="text-zinc-500" />
              <span className="text-[10px] tracking-[0.3em] uppercase text-zinc-500 font-bold">Terminal_Console_v.2.0</span>
            </div>
            <div className="flex gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
              <div className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
              <div className="w-1.5 h-1.5 rounded-full bg-red-600/50 animate-pulse" />
            </div>
          </div>

          {/* CONSOLE FEED */}
          <div className="p-6 md:p-10 space-y-8">
            <div className="space-y-2 opacity-40">
              {logs.map((log, i) => (
                <p key={i} className="text-[11px] uppercase tracking-widest">{log}</p>
              ))}
            </div>

            <form ref={form} onSubmit={sendEmail} className="space-y-10">
              
              {/* CMD: IDENTITY */}
              <div className="flex flex-col md:flex-row md:items-center gap-4 group">
                <span className="text-zinc-600 group-focus-within:text-white transition-colors text-xs whitespace-nowrap uppercase tracking-widest">
                  $ SET_IDENTITY --NAME:
                </span>
                <input 
                  type="text" 
                  name="user_name" 
                  required 
                  autoFocus
                  placeholder="[ENTER_STRING]"
                  className="bg-transparent border-none p-0 text-sm outline-none w-full text-white placeholder:text-zinc-900 uppercase tracking-widest"
                />
              </div>

              {/* CMD: RETURN_PATH */}
              <div className="flex flex-col md:flex-row md:items-center gap-4 group border-t border-zinc-900/50 pt-8">
                <span className="text-zinc-600 group-focus-within:text-white transition-colors text-xs whitespace-nowrap uppercase tracking-widest">
                  $ SET_RETURN_PATH --EMAIL:
                </span>
                <input 
                  type="email" 
                  name="user_email" 
                  required 
                  placeholder="[ADDR@DOMAIN.COM]"
                  className="bg-transparent border-none p-0 text-sm outline-none w-full text-white placeholder:text-zinc-900 uppercase tracking-widest"
                />
              </div>

              {/* CMD: DATA_PACKET */}
              <div className="flex flex-col gap-4 group border-t border-zinc-900/50 pt-8">
                <span className="text-zinc-600 group-focus-within:text-white transition-colors text-xs uppercase tracking-widest">
                  $ WRITE_DATA_PACKET --BODY:
                </span>
                <textarea 
                  name="message" 
                  rows={3} 
                  required 
                  placeholder="[BEGIN_MESSAGE_STRING...]"
                  className="bg-transparent border-none p-0 text-sm outline-none w-full text-white placeholder:text-zinc-900 resize-none uppercase tracking-widest leading-relaxed"
                />
              </div>

              {/* ACTION: EXECUTE */}
              <div className="pt-6 flex flex-col md:flex-row items-center gap-6">
                <button 
                  type="submit" 
                  disabled={status === 'SENDING'}
                  className="relative group px-10 py-3 border border-zinc-800 hover:border-white transition-all disabled:opacity-30 overflow-hidden"
                >
                  <div className="relative z-10 flex items-center gap-3">
                    <span className="text-[10px] tracking-[0.5em] uppercase font-bold group-hover:text-black transition-colors">
                      {status === 'SENDING' ? 'EXECUTING...' : 'EXEC_TRANSMIT'}
                    </span>
                    {status === 'SENDING' ? (
                      <Loader2 size={14} className="animate-spin group-hover:text-black" />
                    ) : (
                      <ChevronRight size={14} className="group-hover:translate-x-1 group-hover:text-black transition-all" />
                    )}
                  </div>
                  <div className="absolute inset-0 bg-white translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500 ease-in-out" />
                </button>

                {/* STATUS RESPONSE */}
                <div className="text-[9px] tracking-[0.4em] uppercase transition-all">
                  {status === 'SUCCESS' && (
                    <p className="text-white flex items-center gap-2 animate-pulse">
                      <CheckCircle2 size={12}/> STATUS_OK: TRANSMITTED
                    </p>
                  )}
                  {status === 'ERROR' && (
                    <p className="text-red-600 flex items-center gap-2 font-bold">
                      <AlertCircle size={12}/> STATUS_FAIL: REFUSED
                    </p>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* TERMINAL FOOTER */}
        <div className="mt-8 flex justify-between items-center px-4 opacity-20 text-[9px] tracking-[0.4em] uppercase">
          <p>Handshake: SSL_STABLE</p>
          <p>LOC: {new Date().getHours()}:{new Date().getMinutes()} GMT</p>
        </div>
      </div>

      <style jsx global>{`
        input:focus::placeholder, textarea:focus::placeholder {
          opacity: 0;
        }
      `}</style>
    </main>
  );
}