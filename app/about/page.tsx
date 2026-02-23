import React from 'react';
import Navbar from '@/app/components/Navbar';
import Image from 'next/image';
import { 
  Github, 
  Linkedin, 
  FileText, 
  ExternalLink, 
  Code2, 
  Terminal, 
  Cpu, 
  Award,
  ShieldCheck
} from 'lucide-react';

export default function AboutPage() {
  const socialLinks = [
    { name: 'GitHub', icon: <Github size={16} />, href: 'https://github.com/Proo2005' },
    { name: 'LinkedIn', icon: <Linkedin size={16} />, href: '#' },
    { name: 'LeetCode', icon: <Code2 size={16} />, href: '#' },
    { name: 'HackerRank', icon: <Terminal size={16} />, href: '#' },
  ];

  const qualifications = [
    { inst: "Institute of Engineering and Management", deg: "B.Tech", score: "8.6 CGPA", year: "Current" },
    { inst: "Aditya Academy Senior Secondary", deg: "Class 12th", score: "80%", year: "2022" },
    { inst: "WWA Cossipore English School", deg: "Class 10th", score: "86%", year: "2020" },
  ];

  const certifications = [
    { 
      title: "Information Theory", 
      issuer: "CUHK", 
      id: "3V30GR40Q0XX", 
      grade: "88.33%",
      desc: "Applied Shannon Entropy & Huffman coding to optimize data transmission."
    },
    { 
      title: "Cyber Security Fundamentals", 
      issuer: "Univ. of London", 
      id: "UOGPMEP0ZG3G", 
      grade: "100%",
      desc: "Mastered CIA Triad & Network Security protocols (TCP/IP, DNS)."
    },
    { 
      title: "Advance Security Topics", 
      issuer: "Univ. of Colorado", 
      id: "2WY9XK0JX32L", 
      grade: "91.66%",
      desc: "Vulnerability Assessment, Pentesting, and IDS methodologies."
    }
  ];

  const skills = [
    { name: 'Next.js / React', val: '90%' },
    { name: 'TypeScript / JS', val: '85%' },
    { name: 'DSA / Logic', val: '85%' },
    { name: 'Python / ML', val: '75%' },
  ];

  return (
    <main className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-mono relative overflow-x-hidden">
      <Navbar />

      <div className="fixed inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-0" />

      <div className="max-w-4xl mx-auto px-6 pt-32 pb-20 relative z-10">
        
        {/* HEADER */}
        <section className="mb-20 flex flex-col md:flex-row items-center gap-12 border-b border-zinc-900 pb-16">
          <div className="relative group">
            <div className="absolute -inset-4 border border-dashed border-zinc-800 rounded-full animate-[spin_30s_linear_infinite] opacity-30" />
            <div className="w-48 h-48 rounded-full overflow-hidden border-2 border-zinc-800 grayscale contrast-125">
              <Image 
                src="/iamges/1.jpg" 
                alt="Prodipta Chakraborty" 
                width={200} 
                height={200} 
                className="object-cover h-full w-full"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-red-600 rounded-full shadow-[0_0_10px_red] animate-pulse" />
          </div>

          <div className="space-y-4 text-center md:text-left">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase leading-none">
              Prodipta<br />Chakraborty
            </h1>
            <p className="text-[10px] tracking-[0.5em] text-zinc-500 uppercase italic">
              Student // Developer // Fitness
            </p>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          
          {/* 01: QUALIFICATIONS */}
          <section className="md:col-span-2 space-y-6">
            <h2 className="text-[10px] tracking-[0.4em] text-zinc-600 uppercase border-b border-zinc-900 pb-2 flex justify-between">
              <span>01_Academic_History</span>
              <span className="text-zinc-800">●●●</span>
            </h2>
            <div className="grid grid-cols-1 gap-px bg-zinc-900 border border-zinc-900">
              {qualifications.map((edu, i) => (
                <div key={i} className="bg-black p-6 flex justify-between items-center group hover:bg-zinc-950 transition-colors">
                  <div className="space-y-1">
                    <p className="text-[9px] text-zinc-600 uppercase">{edu.deg} // {edu.year}</p>
                    <h3 className="text-xs md:text-sm uppercase tracking-tight group-hover:text-white transition-colors">{edu.inst}</h3>
                  </div>
                  <div className="text-right">
                    <p className="text-lg md:text-xl font-bold tracking-tighter">{edu.score}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 02: CERTIFICATIONS & SECURITY PATCHES */}
          <section className="md:col-span-2 space-y-6">
            <h2 className="text-[10px] tracking-[0.4em] text-zinc-600 uppercase border-b border-zinc-900 pb-2 flex justify-between">
              <span>02_Security_Patches_&_Certs</span>
              <Award size={14} className="text-zinc-700" />
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {certifications.map((cert, i) => (
                <div key={i} className="p-5 border border-zinc-900 bg-zinc-950/30 flex flex-col justify-between group hover:border-zinc-500 transition-all">
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <ShieldCheck size={18} className="text-zinc-600 group-hover:text-white transition-colors" />
                      <span className="text-[9px] font-bold text-zinc-700 uppercase tracking-tighter">Verified_Grade: {cert.grade}</span>
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold uppercase tracking-tight text-zinc-300 leading-tight mb-1">{cert.title}</h4>
                      <p className="text-[9px] text-zinc-500 uppercase">{cert.issuer}</p>
                    </div>
                    <p className="text-[10px] text-zinc-600 leading-snug lowercase italic line-clamp-2">{cert.desc}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-zinc-900">
                    <p className="text-[8px] text-zinc-800 font-mono tracking-tighter">ID: {cert.id}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 03: SYSTEM SPECS & TELEMETRY */}
          <section className="space-y-6">
            <h2 className="text-[10px] tracking-[0.4em] text-zinc-600 uppercase border-b border-zinc-900 pb-2">03_System_Telemetry</h2>
            <div className="space-y-4 text-[11px] uppercase tracking-widest">
              <div className="flex justify-between border-b border-zinc-900/50 pb-2">
                <span className="text-zinc-500">Location</span>
                <span>Kolkata, WB</span>
              </div>
              <div className="flex justify-between border-b border-zinc-900/50 pb-2">
                <span className="text-zinc-500">Physical</span>
                <span>5'6" // 64.8KG</span>
              </div>
              <div className="flex justify-between border-b border-zinc-900/50 pb-2">
                <span className="text-zinc-500">Focus</span>
                <span>Fitness</span>
              </div>
              <div className="flex justify-between text-red-500/60 font-bold">
                <span>Hardware Fault</span>
                <span>Null</span>
              </div>
            </div>
          </section>

          {/* 04: SKILLS / RESOURCE ALLOCATION */}
          <section className="space-y-6">
            <h2 className="text-[10px] tracking-[0.4em] text-zinc-600 uppercase border-b border-zinc-900 pb-2">04_Resource_Allocation</h2>
            <div className="space-y-5">
              {skills.map((skill) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between text-[9px] uppercase tracking-widest text-zinc-400">
                    <span>{skill.name}</span>
                    <span>{skill.val}</span>
                  </div>
                  <div className="h-[2px] w-full bg-zinc-900">
                    <div className="h-full bg-white shadow-[0_0_8px_white]" style={{ width: skill.val }} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 05: CONNECTIVITY & PERIPHERALS */}
          <section className="space-y-6">
            <h2 className="text-[10px] tracking-[0.4em] text-zinc-600 uppercase border-b border-zinc-900 pb-2">05_Connectivity</h2>
            <div className="grid grid-cols-2 gap-2">
              {socialLinks.map((link) => (
                <a key={link.name} href={link.href} className="flex items-center gap-3 p-3 border border-zinc-900 hover:bg-white hover:text-black transition-all group">
                  <span className="opacity-50 group-hover:opacity-100">{link.icon}</span>
                  <span className="text-[9px] uppercase tracking-[0.2em]">{link.name}</span>
                </a>
              ))}
            </div>
          </section>

          {/* 06: SYSTEM FILES (DOWNLOADS) */}
          <section className="space-y-6">
            <h2 className="text-[10px] tracking-[0.4em] text-zinc-600 uppercase border-b border-zinc-900 pb-2">06_System_Files</h2>
            <div className="grid grid-cols-1 gap-2">
              <a href="/pdf/cv.pdf" download className="flex justify-between items-center p-4 bg-zinc-900 hover:bg-white hover:text-black transition-all">
                <div className="flex items-center gap-3">
                  <FileText size={16} />
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Download_CV.pdf</span>
                </div>
                <ExternalLink size={12} />
              </a>
              <div className="flex justify-between items-center p-4 border border-zinc-900 opacity-40 italic">
                <div className="flex items-center gap-3 text-[10px]">
                  <Cpu size={16} />
                  <span>PORTFOLIO_V2.0</span>
                </div>
                <span className="text-[8px]">STABLE</span>
              </div>
            </div>
          </section>

          {/* 07: ACTIVE BUILDS */}
          <section className="md:col-span-2 space-y-6 mt-4">
            <h2 className="text-[10px] tracking-[0.4em] text-zinc-600 uppercase border-b border-zinc-900 pb-2 flex justify-between">
              <span>07_Active_Builds</span>
              <Terminal size={14} className="text-zinc-700" />
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {['Ishara (Sign Detection)', 'GigFlow (Marketplace)', 'Zep-It (Delivery)'].map((project) => (
                <div key={project} className="p-5 border border-zinc-900 hover:border-zinc-500 transition-colors">
                  <div className="w-1 h-1 bg-zinc-700 mb-4 rounded-full" />
                  <p className="text-xs uppercase tracking-tight leading-tight">{project}</p>
                </div>
              ))}
            </div>
          </section>

          {/* LOGIC STACK BIO */}
          <section className="md:col-span-2 pt-10 border-t border-zinc-900">
            <p className="text-xs text-zinc-500 leading-relaxed max-w-2xl italic">
              "Synthesizing data structures and algorithms with modern web architectures. 
              Currently focused on the intersection of AI-ML integration within the MERN and Next.js ecosystem. 
              Developing high-performance digital hardware interfaces through code."
            </p>
          </section>

        </div>

        {/* FOOTER */}
        <footer className="mt-32 pt-12 border-t border-zinc-900 flex justify-between opacity-20 text-[8px] tracking-[0.5em] uppercase">
          <p>User: PRODIPTA_C // 22.5726 N</p>
          <p>Build_Ver: 02.23.26</p>
        </footer>
      </div>
    </main>
  );
}