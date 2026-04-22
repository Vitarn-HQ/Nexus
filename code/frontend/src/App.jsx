import React, { useState, useEffect } from 'react';
import { Code2, Users, Play, Save, Share2, Terminal, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

function App() {
  const [code, setCode] = useState('// Welcome to Nexus Collaborative IDE\n\nfunction helloWorld() {\n  console.log("Hello from Vitarn Nexus!");\n}\n\nhelloWorld();');
  const [collaborators, setCollaborators] = useState(['You', 'Alex', 'Sarah']);

  return (
    <div className="min-h-screen bg-[#050505] text-slate-300 font-mono flex flex-col">
      {/* Top Bar */}
      <header className="h-14 border-b border-white/5 bg-[#0a0a0a] flex justify-between items-center px-6">
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-indigo-500/20 rounded-md">
            <Code2 className="text-indigo-400" size={20} />
          </div>
          <span className="text-sm font-bold tracking-tighter text-white">NEXUS <span className="text-indigo-500">IDE</span></span>
          <div className="h-4 w-px bg-white/10 mx-2"></div>
          <span className="text-[10px] text-slate-500 uppercase tracking-widest">Project_Nexus_Alpha</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex -space-x-2 mr-4">
            {collaborators.map((c, i) => (
              <div key={i} className={`w-7 h-7 rounded-full border-2 border-[#0a0a0a] flex items-center justify-center text-[10px] font-bold ${i === 0 ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-400'}`}>
                {c[0]}
              </div>
            ))}
          </div>
          <button className="flex items-center gap-2 text-xs bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-md transition">
            <Share2 size={14} /> Share
          </button>
          <button className="flex items-center gap-2 text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-1.5 rounded-md transition font-bold">
            <Play size={14} fill="currentColor" /> Run Code
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-12 border-r border-white/5 bg-[#080808] flex flex-col items-center py-4 gap-6">
          <Code2 size={20} className="text-indigo-400 cursor-pointer" />
          <Users size={20} className="text-slate-600 cursor-pointer hover:text-slate-400" />
          <Save size={20} className="text-slate-600 cursor-pointer hover:text-slate-400" />
          <div className="mt-auto flex flex-col gap-6 mb-4">
            <Cpu size={20} className="text-slate-600" />
          </div>
        </aside>

        {/* Editor Area */}
        <main className="flex-1 flex flex-col relative">
          <div className="absolute top-4 right-6 z-10 flex gap-2">
            <span className="px-2 py-1 bg-green-500/10 text-green-400 text-[10px] rounded border border-green-500/20">Synced</span>
          </div>
          
          <textarea 
            className="flex-1 bg-transparent p-8 outline-none resize-none text-sm leading-relaxed"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck="false"
          ></textarea>

          {/* Terminal Section */}
          <div className="h-48 border-t border-white/5 bg-[#080808] flex flex-col">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/2 border-b border-white/5">
              <Terminal size={14} className="text-slate-500" />
              <span className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Output</span>
            </div>
            <div className="p-4 text-xs font-mono text-green-400">
              <p className="text-slate-500">$ python nexus_run.py</p>
              <p>Hello from Vitarn Nexus!</p>
              <p className="text-slate-500 mt-2">$</p>
            </div>
          </div>
        </main>
      </div>

      <footer className="h-6 bg-[#0a0a0a] border-t border-white/5 flex items-center px-4 justify-between">
        <div className="flex gap-4 text-[9px] text-slate-600 uppercase tracking-widest">
          <span>Main.py</span>
          <span>UTF-8</span>
          <span>Python 3.12</span>
        </div>
        <div className="flex items-center gap-2 text-[9px] text-slate-500">
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
          Connected to Nexus Cloud
        </div>
      </footer>
    </div>
  );
}

export default App;
