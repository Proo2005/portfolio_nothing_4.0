"use client"
import Image from 'next/image';
import Navbar from './components/Navbar';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 md:p-24 overflow-hidden selection:bg-white selection:text-black font-mono">
      <Navbar />

      {/* --- HARDWARE OVERLAYS --- */}
      {/* Viewfinder Brackets */}
      <div className="fixed inset-6 pointer-events-none border-t border-l border-zinc-800 w-8 h-8 z-50" />
      <div className="fixed bottom-6 right-6 pointer-events-none border-b border-r border-zinc-800 w-8 h-8 z-50" />
      
      {/* Background Noise & Grid */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Top Left: Technical Specs */}
      <div className="absolute top-24 left-10 space-y-1 hidden md:block">
        <p className="text-[9px] tracking-[0.4em] uppercase text-zinc-500">Model: NP-3A_DEV</p>
        <p className="text-[9px] tracking-[0.4em] uppercase text-zinc-500">Core: 8-GEN-3_HYBRID</p>
        <div className="flex gap-1 pt-2">
          <div className="w-1 h-1 bg-red-600 rounded-full animate-pulse" /> {/* The Signature Nothing Red Dot */}
          <div className="w-8 h-[1px] bg-zinc-800 mt-[3px]" />
        </div>
      </div>

      <div className="w-full max-w-6xl flex flex-col md:flex-row items-center justify-between gap-12 z-10">
        
        {/* LEFT SECTION: TEXT CONTENT */}
        <div className="flex-1 space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 bg-zinc-900 border border-zinc-800 text-[10px] tracking-widest text-zinc-400">v2.0.26</span>
              <div className="h-px w-12 bg-zinc-800" />
            </div>
            <h1 className="text-5xl md:text-8xl font-bold tracking-tighter uppercase leading-[0.85]">
              Web <br />
              <span className="text-zinc-600">Dev</span>
              <span className="animate-glyph-blink inline-block translate-y-1 ml-2">.</span>
              <br />
              <span className="text-3xl md:text-5xl opacity-80">AIML Enthusiast</span>
            </h1>
          </div>
          
          <div className="relative group max-w-sm">
            {/* Decorative Bar */}
            <div className="absolute -left-4 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-zinc-500 to-transparent opacity-30" />
            <p className="text-zinc-500 text-xs md:text-sm font-mono tracking-wide leading-relaxed pl-4">
              [ SYSTEM_OVERVIEW ]: <br />
              Synthesizing aesthetic minimalism with high-performance neural compute. 
              Designing human-centric digital hardware interfaces.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <button className="relative overflow-hidden group border border-zinc-800 px-8 py-3 text-[11px] uppercase tracking-[0.4em] hover:border-white transition-all duration-700">
              <span className="relative z-10 group-hover:text-black transition-colors duration-500" ><a href='/initialize'>Initialize</a></span>
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </button>
            <div className="flex flex-col gap-1">
              <div className="w-2 h-2 bg-zinc-800 rounded-full" />
              <div className="w-2 h-2 bg-zinc-600 rounded-full animate-pulse" />
              <div className="w-2 h-2 bg-zinc-800 rounded-full" />
            </div>
          </div>
        </div>

        {/* RIGHT SECTION: IMAGE & GLYPH 3A INTERFACE */}
        <div className="relative">
          {/* Glyph Light 1: The "C" Curve (Top Right) */}
          <div className="absolute -top-10 -right-10 w-40 h-40 border-t-4 border-r-4 border-white/90 rounded-full shadow-[0_0_25px_rgba(255,255,255,0.3)] opacity-80 rotate-12" />
          
          {/* Glyph Light 2: The Dash (Bottom) */}
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-32 h-[4px] bg-white rounded-full shadow-[0_0_20px_rgba(255,255,255,0.4)] animate-glyph-pulse" />
          
          {/* Glyph Light 3: The Pill (Left) */}
          <div className="absolute top-1/2 -left-12 -translate-y-1/2 w-[6px] h-24 bg-white/90 rounded-full shadow-[0_0_15px_rgba(255,255,255,0.3)]" />

          {/* Profile Container */}
          <div className="w-72 h-72 md:w-[450px] md:h-[450px] rounded-full border border-zinc-900 p-4 bg-zinc-950/50 flex items-center justify-center relative backdrop-blur-sm">
            {/* The Internal "Circuitry" Circles */}
            <div className="absolute inset-8 rounded-full border border-dashed border-zinc-800 opacity-40 animate-[spin_20s_linear_infinite]" />
            <div className="absolute inset-16 rounded-full border border-zinc-900 opacity-60" />

            <div className="w-full h-full relative rounded-full overflow-hidden grayscale contrast-[1.1] brightness-90 group">
               <Image 
                src="/iamges/1.jpg" 
                alt="Profile Image" 
                fill 
                className="object-cover group-hover:scale-110 transition-transform duration-1000"
               />
               {/* Scanline Effect */}
               <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent h-20 w-full -translate-y-full animate-[scan_4s_linear_infinite]" />
            </div>
          </div>

          {/* Label under image */}
          <div className="absolute -bottom-4 right-0 flex items-center gap-2">
            <span className="text-[8px] tracking-[0.5em] text-zinc-600 font-mono">ID: 01-005</span>
          </div>
        </div>
      </div>

      {/* --- BOTTOM SECTION --- */}
      <div className="absolute bottom-10 w-full px-10 flex justify-between items-end">
        <div className="space-y-2">
          <div className="h-1 w-20 bg-zinc-900">
             <div className="h-full w-1/3 bg-zinc-400" /> {/* Progress Bar style */}
          </div>
          <p className="text-[9px] tracking-[0.4em] opacity-30 uppercase italic">Power Management: Optimal</p>
        </div>
        
        <div className="text-right space-y-1 opacity-30 font-mono text-[9px] tracking-[0.4em]">
          <p>44.3875° N, 79.6872° W</p>
          <p>© 2026 NOTHING_TECH</p>
        </div>
      </div>

      <style jsx global>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(500%); }
        }
      `}</style>
    </main>
  );
}