import React, { useState, useEffect } from 'react';
import { NoiseBackground } from './components/NoiseBackground';
import { SiteCard } from './components/SiteCard';
import { findObscureSite } from './services/geminiService';
import { CATEGORIES, LOADING_MESSAGES } from './constants';
import { AppState, DiscoveredSite, SearchCategory } from './types';
import { Sparkles, Radio, RefreshCw, History, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const [currentSite, setCurrentSite] = useState<DiscoveredSite | null>(null);
  const [history, setHistory] = useState<DiscoveredSite[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<SearchCategory>(CATEGORIES[0]);
  const [loadingMsg, setLoadingMsg] = useState(LOADING_MESSAGES[0]);
  const [error, setError] = useState<string | null>(null);

  // Cycle loading messages
  useEffect(() => {
    if (state === AppState.SEARCHING) {
      const interval = setInterval(() => {
        setLoadingMsg(LOADING_MESSAGES[Math.floor(Math.random() * LOADING_MESSAGES.length)]);
      }, 1200);
      return () => clearInterval(interval);
    }
  }, [state]);

  const handleDive = async () => {
    setState(AppState.SEARCHING);
    setError(null);

    try {
      // Randomize prompt slightly to ensure variety even within the same category
      const randomSeed = Math.random().toString(36).substring(7);
      const contextualPrompt = `${selectedCategory.prompt} (Seed: ${randomSeed})`;
      
      const site = await findObscureSite(contextualPrompt);
      site.category = selectedCategory.label;

      setCurrentSite(site);
      setHistory(prev => [site, ...prev]);
      setState(AppState.FOUND);
    } catch (err) {
      console.error(err);
      setError("Connection intercepted. The deep web refused the query. Try again.");
      setState(AppState.ERROR);
    }
  };

  return (
    <div className="min-h-screen w-full relative overflow-x-hidden text-gray-200">
      <NoiseBackground />
      
      {/* CRT Scanline Overlay (global) */}
      <div className="fixed inset-0 z-50 pointer-events-none crt-overlay"></div>

      {/* Header */}
      <header className="relative z-10 p-6 flex justify-between items-center border-b border-white/5 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <h1 className="text-2xl font-bold tracking-tighter font-mono text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">
            OBSCURA
          </h1>
        </div>
        <div className="text-xs font-mono text-gray-500 hidden sm:block">
          PROTOCOL: GEMINI-2.5-FLASH // UPLINK: SECURE
        </div>
      </header>

      <main className="relative z-10 container mx-auto px-4 py-12 flex flex-col items-center justify-center min-h-[80vh]">
        
        {/* Initial State & Selection */}
        {(state === AppState.IDLE || state === AppState.FOUND || state === AppState.ERROR) && (
          <div className="w-full max-w-xl mb-12 animate-fade-in">
             
             {state === AppState.IDLE && (
                <div className="text-center mb-12">
                  <h2 className="text-4xl md:text-6xl font-bold mb-6 font-mono">
                    EXPLORE THE<br/>
                    <span className="text-gray-600">FORGOTTEN</span> WEB
                  </h2>
                  <p className="text-gray-400 text-lg max-w-md mx-auto">
                    Drift away from the algorithm. Discover obscure, weird, and unviewed corners of the internet.
                  </p>
                </div>
             )}

             {/* Category Selector */}
             <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
               {CATEGORIES.map(cat => (
                 <button
                   key={cat.id}
                   onClick={() => setSelectedCategory(cat)}
                   className={`p-3 text-xs md:text-sm font-mono border transition-all text-left
                     ${selectedCategory.id === cat.id 
                       ? 'border-green-500 bg-green-500/10 text-green-400 shadow-[0_0_15px_rgba(34,197,94,0.2)]' 
                       : 'border-white/10 text-gray-500 hover:border-white/30 hover:text-gray-300'
                     }`}
                 >
                   {cat.label}
                 </button>
               ))}
             </div>

             {/* Dive Button */}
             <button
               onClick={handleDive}
               className="w-full group relative h-20 md:h-24 bg-white text-black font-bold text-2xl md:text-3xl tracking-widest uppercase font-mono overflow-hidden rounded-sm hover:bg-green-400 transition-colors"
             >
               <span className="absolute inset-0 flex items-center justify-center gap-4 group-hover:scale-110 transition-transform duration-500">
                 <Sparkles className="w-6 h-6 md:w-8 md:h-8" />
                 INITIATE DIVE
                 <Sparkles className="w-6 h-6 md:w-8 md:h-8" />
               </span>
               {/* Button Glitch Effect Lines */}
               <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity" 
                    style={{backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, #000 10px, #000 12px)'}}>
               </div>
             </button>

             {state === AppState.ERROR && error && (
               <div className="mt-6 p-4 border border-red-500/30 bg-red-900/10 text-red-400 font-mono text-sm flex items-center justify-center gap-2">
                 <AlertCircle className="w-4 h-4" />
                 {error}
               </div>
             )}
          </div>
        )}

        {/* Searching State */}
        {state === AppState.SEARCHING && (
          <div className="flex flex-col items-center justify-center py-20">
             <div className="relative w-24 h-24 mb-8">
               <div className="absolute inset-0 border-4 border-t-green-500 border-r-transparent border-b-green-500 border-l-transparent rounded-full animate-spin"></div>
               <div className="absolute inset-2 border-4 border-t-transparent border-r-emerald-700 border-b-transparent border-l-emerald-700 rounded-full animate-spin-reverse opacity-70"></div>
               <div className="absolute inset-0 flex items-center justify-center">
                 <Radio className="w-8 h-8 text-green-500 animate-pulse" />
               </div>
             </div>
             <p className="text-green-500 font-mono text-lg tracking-widest animate-pulse">
               {loadingMsg}
             </p>
             <p className="text-gray-600 font-mono text-xs mt-2 uppercase">
               Target Sector: {selectedCategory.label}
             </p>
          </div>
        )}

        {/* Result State */}
        {state === AppState.FOUND && currentSite && (
          <div className="w-full flex flex-col items-center animate-fade-in-up">
            <SiteCard site={currentSite} />
            
            <button 
              onClick={handleDive}
              className="mt-8 text-gray-500 hover:text-green-400 flex items-center gap-2 font-mono text-sm transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              SEARCH AGAIN
            </button>
          </div>
        )}

        {/* History List (Only show if there is history and not searching) */}
        {history.length > 0 && state !== AppState.SEARCHING && (
           <div className="mt-24 w-full max-w-4xl border-t border-white/5 pt-8">
             <h3 className="text-gray-500 font-mono text-xs uppercase mb-6 flex items-center gap-2">
               <History className="w-3 h-3" />
               Recent Discoveries
             </h3>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
               {history.slice(0, 6).map(site => (
                 <a 
                   key={site.id} 
                   href={site.url} 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="block p-4 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-green-500/30 rounded transition-all group"
                 >
                   <div className="text-green-400 font-bold text-sm truncate font-mono mb-1 group-hover:text-green-300">
                     {site.title}
                   </div>
                   <div className="text-gray-500 text-xs truncate">
                     {site.url}
                   </div>
                 </a>
               ))}
             </div>
           </div>
        )}
      </main>
      
      {/* Add some custom keyframes via style injection since Tailwind config isn't accessible directly */}
      <style>{`
        @keyframes spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .animate-spin-reverse {
          animation: spin-reverse 1s linear infinite;
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.5s ease-out forwards;
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
