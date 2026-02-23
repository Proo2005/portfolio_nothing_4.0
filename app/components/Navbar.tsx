"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const pathname = usePathname();
  
  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Projects', href: '/projects' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-2xl">
      {/* Outer Shell */}
      <div className="relative overflow-hidden bg-zinc-950/40 backdrop-blur-xl border border-zinc-800/50 rounded-full px-6 py-3 flex items-center justify-between shadow-2xl">
        
        {/* Subtle Noise Texture Overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

        {/* Brand/Logo */}
        <div className="flex items-center gap-2 group cursor-crosshair">
          <div className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse shadow-[0_0_8px_rgba(220,38,38,0.8)]" />
          <span className="text-[9px] tracking-[0.4em] uppercase font-mono text-zinc-500 group-hover:text-white transition-colors">
            NP_V2
          </span>
        </div>

        {/* Navigation Links */}
        <ul className="flex items-center gap-6 md:gap-8 relative z-10">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.name} className="relative">
                <Link 
                  href={link.href}
                  className={`text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-mono transition-all duration-500 ${
                    isActive ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {link.name}
                </Link>
                {/* Active Indicator (Nothing Style Dot) */}
                {isActive && (
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-white rounded-full shadow-[0_0_5px_white]" />
                )}
              </li>
            );
          })}
        </ul>

        {/* Admin Interface Status */}
        <Link 
          href="/admin" 
          className="group flex items-center gap-3 border-l border-zinc-800/50 pl-6"
        >
          <span className="text-[9px] tracking-[0.3em] uppercase text-zinc-600 group-hover:text-white transition-all">
            ADMIN
          </span>
          <div className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-20"></span>
            <span className={`relative inline-flex rounded-full h-1.5 w-1.5 transition-colors ${
              pathname === '/admin' ? 'bg-white' : 'bg-zinc-800 group-hover:bg-zinc-400'
            }`}></span>
          </div>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;