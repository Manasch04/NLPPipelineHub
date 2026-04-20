"use client";

import React, { useState } from "react";
import { 
  Type, 
  FileText, 
  Tag, 
  Zap, 
  Layout, 
  Layers, 
  Terminal, 
  Send,
  Loader2,
  Sparkles,
  Search,
  CheckCircle,
  Copy,
  Cpu
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

const API_BASE = "/api";

export default function NLPHub() {
  const [inputText, setInputText] = useState("");
  const [activeTab, setActiveTab] = useState("summarize");
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const tabs = [
    { id: "summarize", name: "Summarize", icon: FileText, color: "text-blue-500", desc: "Condense long articles into key points" },
    { id: "classify", name: "Classify", icon: Tag, color: "text-purple-500", desc: "Zero-shot topic classification" },
    { id: "ner", name: "NER extractor", icon: Type, color: "text-green-500", desc: "Identify names, orgs, and locations" }
  ];

  const handleProcess = async () => {
    if (!inputText.trim()) return;
    setIsLoading(true);
    setResult(null);

    try {
      let res;
      if (activeTab === "summarize") {
        res = await axios.post(`${API_BASE}/summarize`, { text: inputText });
        setResult(res.data.summary);
      } else if (activeTab === "classify") {
        res = await axios.post(`${API_BASE}/classify`, { 
          text: inputText, 
          candidate_labels: ["technology", "business", "politics", "sports", "entertainment"] 
        });
        setResult(res.data);
      } else {
        res = await axios.post(`${API_BASE}/ner`, { text: inputText });
        setResult(res.data.entities);
      }
    } catch (err) {
      console.error(err);
      setResult("Error processing request. Model might be too large for this serverless environment.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020203] text-white font-sans selection:bg-blue-500/30">
      {/* Dynamic Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/5 blur-[120px] rounded-full"></div>
      </div>

      <div className="max-w-6xl mx-auto px-8 py-12 relative flex flex-col min-h-screen">
        <header className="flex items-center justify-between mb-16">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-black shadow-[0_0_20px_rgba(255,255,255,0.2)]">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tighter">NLP Pipeline Hub</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold">Autonomous Microservices KERNEL</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <nav className="flex gap-8 text-sm font-medium text-zinc-400">
              <a href="#" className="hover:text-white transition-colors">Documentation</a>
              <a href="#" className="hover:text-white transition-colors">API Keys</a>
            </nav>
            <div className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-full flex items-center gap-2 text-[10px] font-bold text-blue-400">
               <Zap className="w-3 h-3 fill-current" /> SYSTEM READY
            </div>
          </div>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-12 gap-12 flex-1">
          {/* Controls */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => { setActiveTab(tab.id); setResult(null); }}
                  className={`w-full group p-6 rounded-3xl border text-left transition-all duration-300 ${activeTab === tab.id ? 'bg-zinc-900 border-zinc-700 shadow-xl' : 'bg-transparent border-zinc-900 hover:border-zinc-800'}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl transition-colors ${activeTab === tab.id ? 'bg-white text-black' : 'bg-zinc-900 text-zinc-500 group-hover:text-white'}`}>
                      <tab.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className={`font-bold transition-colors ${activeTab === tab.id ? 'text-white' : 'text-zinc-500'}`}>{tab.name}</h3>
                      <p className="text-xs text-zinc-600 mt-1">{tab.desc}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-3xl">
              <h4 className="text-[10px] uppercase font-bold text-zinc-500 mb-4 tracking-widest flex items-center gap-2">
                <Terminal className="w-3 h-3" /> Model Specifications
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-500">Framework</span>
                  <span className="text-zinc-300">PyTorch / Transformers</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-500">Quantization</span>
                  <span className="text-zinc-300">FP16 / Dynamic</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-500">Latency Avg.</span>
                  <span className="text-zinc-300 text-blue-400">~240ms</span>
                </div>
              </div>
            </div>
          </div>

          {/* Processor */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="relative group">
              <textarea 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste your source text or article here..."
                className="w-full h-80 bg-zinc-900/30 border-2 border-zinc-800 rounded-[2rem] p-8 text-sm focus:outline-none focus:border-blue-500/50 transition-all resize-none shadow-2xl backdrop-blur-sm"
              />
              <button 
                onClick={handleProcess}
                disabled={isLoading || !inputText.trim()}
                className="absolute bottom-6 right-6 px-8 py-4 bg-white text-black font-bold uppercase text-[10px] tracking-widest rounded-2xl hover:bg-zinc-200 transition-all flex items-center gap-3 disabled:bg-zinc-800 disabled:text-zinc-500"
              >
                {isLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                Run Inference
              </button>
            </div>

            <div className="flex-1 bg-zinc-900/30 border-2 border-zinc-800 rounded-[2rem] p-8 relative overflow-hidden flex flex-col">
               <div className="flex items-center justify-between mb-6">
                  <h4 className="text-[10px] uppercase font-bold text-zinc-500 tracking-widest flex items-center gap-2">
                    <Cpu className="w-3 h-3" /> Output Buffer
                  </h4>
                  {result && <button className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"><Copy className="w-4 h-4 text-zinc-600" /></button>}
               </div>

               <div className="flex-1 overflow-y-auto">
                 <AnimatePresence mode="wait">
                    {!result && !isLoading && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center h-full text-center py-10 opacity-20">
                        <Search className="w-12 h-12 mb-4" />
                        <p className="text-sm">Awaiting task execution...</p>
                      </motion.div>
                    )}
                    
                    {isLoading && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center h-full gap-4">
                        <div className="flex gap-2">
                          <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></span>
                          <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                          <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                        </div>
                        <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">Processing Neural Layer...</span>
                      </motion.div>
                    )}

                    {result && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-sm leading-relaxed text-zinc-300">
                        {typeof result === 'string' ? (
                          <p>{result}</p>
                        ) : activeTab === 'classify' ? (
                          <div className="space-y-4">
                            {result.labels.map((label: string, i: number) => (
                              <div key={i} className="space-y-2">
                                <div className="flex justify-between text-xs">
                                  <span className="capitalize">{label}</span>
                                  <span className="text-zinc-500">{(result.scores[i] * 100).toFixed(1)}%</span>
                                </div>
                                <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                                  <motion.div initial={{ width: 0 }} animate={{ width: `${result.scores[i]*100}%` }} className="h-full bg-blue-500"></motion.div>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="flex flex-wrap gap-2">
                            {result.map((ent: any, i: number) => (
                              <div key={i} className="px-3 py-1.5 bg-zinc-800 border border-zinc-700 rounded-xl flex items-center gap-2">
                                <span className="text-xs font-bold text-white">{ent.word}</span>
                                <span className="text-[10px] text-zinc-500 font-mono uppercase">{ent.entity_group || ent.entity}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    )}
                 </AnimatePresence>
               </div>
            </div>
          </div>
        </main>
        
        <footer className="mt-12 py-8 border-t border-zinc-900 flex justify-between text-[10px] text-zinc-600 font-bold uppercase tracking-widest">
           <div>© 2026 Manas Chauhan — Enterprise AI Portfolio</div>
           <div className="flex gap-8">
             <span className="flex items-center gap-2 tracking-widest"><CheckCircle className="w-3 h-3 text-green-500" /> GPU Acceleration Optimized</span>
             <span className="flex items-center gap-2 tracking-widest"><CheckCircle className="w-3 h-3 text-green-500" /> Vercel Serverless Ready</span>
           </div>
        </footer>
      </div>
    </div>
  );
}
