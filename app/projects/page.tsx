// 1. REMOVED "use client" so Metadata and async fetching work
import Navbar from '@/app/components/Navbar';
import type { Metadata } from 'next';

// This ONLY works in Server Components
export const metadata: Metadata = {
  title: 'Projects // Nothing Portfolio',
  description: 'A technical index of hardware-inspired software modules.',
};

async function getAllRepos() {
  const username = "Proo2005"; 
  try {
    const res = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`, {
      next: { revalidate: 3600 } 
    });
    
    if (!res.ok) throw new Error('API_SYNC_FAILED');
    return await res.json();
  } catch (e) {
    console.error("Github sync error:", e);
    return [];
  }
}

export default async function ProjectsPage() {
  const repos = await getAllRepos();

  return (
    <main className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-mono relative">
      <Navbar />

      {/* --- HARDWARE OVERLAYS --- */}
      <div className="fixed inset-0 opacity-[0.04] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat z-0" />
      
      <div className="fixed top-24 left-8 w-4 h-4 border-t border-l border-zinc-800 z-40" />
      <div className="fixed bottom-8 right-8 w-4 h-4 border-b border-r border-zinc-800 z-40" />

      <div className="max-w-[1600px] mx-auto px-6 pt-32 pb-20 relative z-10">
        
        <header className="mb-12 border-b border-zinc-900 pb-10 flex flex-col md:flex-row justify-between items-end">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse shadow-[0_0_8px_rgba(220,38,38,0.6)]" />
              <span className="text-[10px] tracking-[0.6em] text-zinc-500 uppercase">Archive_Access_Active</span>
            </div>
            <h1 className="text-6xl md:text-9xl font-bold tracking-tighter uppercase leading-none">
              ALL_REPOS<span className="animate-glyph-blink">_</span>
            </h1>
          </div>
          <div className="text-[10px] tracking-[0.4em] text-zinc-600 text-right mt-6 md:mt-0 uppercase">
             <p>Unit_Count: {repos.length}</p>
             <p>Latency: 24ms</p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 border-t border-l border-zinc-900">
          {repos.length > 0 ? (
            repos.map((repo: any, index: number) => (
              <a 
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                key={repo.id}
                className="group relative border-r border-b border-zinc-900 p-8 hover:bg-zinc-950 transition-all duration-500 overflow-hidden block"
              >
                <div className="flex justify-between items-start mb-12">
                  <span className="text-[9px] text-zinc-700 tracking-[0.4em] font-bold">
                    MOD_{String(index + 1).padStart(3, '0')}
                  </span>
                  <div className="w-1.5 h-1.5 rounded-full bg-zinc-800 group-hover:bg-white transition-colors shadow-[0_0_10px_white]" />
                </div>

                <div className="space-y-4 mb-16">
                  <h3 className="text-lg font-bold tracking-tighter uppercase group-hover:text-white text-zinc-400 transition-colors">
                    {repo.name.replace(/-/g, '_')}
                  </h3>
                  <div className="inline-block px-2 py-0.5 border border-zinc-800 text-[8px] tracking-widest text-zinc-600 uppercase">
                    {repo.language || "Binary"}
                  </div>
                </div>

                <div className="flex items-center gap-6 mt-auto">
                  <div className="space-y-1">
                    <div className="text-[8px] text-zinc-700 uppercase tracking-widest">Stars</div>
                    <div className="text-xs text-zinc-500">{repo.stargazers_count}</div>
                  </div>
                  <div className="w-px h-6 bg-zinc-900" />
                  <div className="space-y-1">
                    <div className="text-[8px] text-zinc-700 uppercase tracking-widest">Visibility</div>
                    <div className="text-xs text-zinc-500 capitalize">{repo.visibility}</div>
                  </div>
                </div>
              </a>
            ))
          ) : (
            <div className="col-span-full py-20 text-center border-r border-b border-zinc-900">
              <p className="text-[10px] tracking-[0.5em] text-zinc-700 animate-pulse uppercase">Searching_For_Signal...</p>
            </div>
          )}
        </div>

        <footer className="mt-12 flex justify-between text-[9px] tracking-[0.5em] text-zinc-800 uppercase">
          <p>End_Of_Directory</p>
          <p>Loc: 22.5726° N, 88.3639° E</p>
        </footer>
      </div>
    </main>
  );
}