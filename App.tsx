
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useMemo, useRef, useEffect } from 'react';

// --- Types ---
interface Episode {
  id: string;
  title: string;
  description: string;
  audioUrl: string;
  date: string;
  duration: string;
  category: string;
}

// --- Mock Data (User can edit this list) ---
const EPISODES: Episode[] = [
  {
    id: '1',
    title: "The Honeycomb Strategy",
    description: "In this episode, we dive deep into how bees organize their colonies and what humans can learn about efficiency.",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", // PASTE YOUR AUDIO LINK HERE
    date: "Oct 24, 2023",
    duration: "12:45",
    category: "Nature"
  },
  {
    id: '2',
    title: "Flight of the Worker Bee",
    description: "Exploring the incredible distances worker bees travel every single day to sustain the hive.",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", // PASTE YOUR AUDIO LINK HERE
    date: "Oct 18, 2023",
    duration: "15:20",
    category: "Science"
  },
  {
    id: '3',
    title: "The Queen's Gambit",
    description: "The life of a Queen bee is more complex than it seems. We discuss succession and hive politics.",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", // PASTE YOUR AUDIO LINK HERE
    date: "Oct 10, 2023",
    duration: "18:10",
    category: "Politics"
  },
  {
    id: '4',
    title: "Urban Beekeeping 101",
    description: "Can you keep bees in the middle of a city? We talk to London's most successful rooftop beekeepers.",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", // PASTE YOUR AUDIO LINK HERE
    date: "Sep 28, 2023",
    duration: "22:05",
    category: "Lifestyle"
  },
  {
    id: '5',
    title: "Pollen & Purpose",
    description: "An interview with environmentalists on the critical role of bees in our global food security.",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3", // PASTE YOUR AUDIO LINK HERE
    date: "Sep 15, 2023",
    duration: "14:30",
    category: "Environment"
  }
];

// --- Components ---

const EpisodeCard: React.FC<{ episode: Episode; isPlaying: boolean; onPlay: () => void }> = ({ episode, isPlaying, onPlay }) => (
  <div 
    className={`group relative bg-neutral-900/40 border border-neutral-800 rounded-xl p-5 transition-all duration-300 hover:border-amber-500/50 hover:bg-neutral-900/60 flex flex-col gap-4 ${isPlaying ? 'ring-2 ring-amber-500/30 border-amber-500/50' : ''}`}
  >
    <div className="flex justify-between items-start">
      <span className="text-[10px] font-bold uppercase tracking-widest text-amber-500 bg-amber-500/10 px-2 py-1 rounded">
        {episode.category}
      </span>
      <span className="text-xs text-neutral-500 font-mono">{episode.date}</span>
    </div>
    
    <div>
      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
        {episode.title}
      </h3>
      <p className="text-sm text-neutral-400 line-clamp-2 leading-relaxed">
        {episode.description}
      </p>
    </div>

    <div className="mt-auto flex items-center justify-between pt-4 border-t border-neutral-800/50">
      <div className="flex items-center gap-2 text-xs text-neutral-500">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        {episode.duration}
      </div>
      
      <button 
        onClick={onPlay}
        className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-wider transition-all
          ${isPlaying 
            ? 'bg-amber-500 text-black' 
            : 'bg-white hover:bg-amber-500 text-black'
          }`}
      >
        {isPlaying ? (
          <><div className="flex gap-0.5 h-3 items-end"><div className="w-1 bg-black animate-pulse h-full"></div><div className="w-1 bg-black animate-pulse h-2"></div><div className="w-1 bg-black animate-pulse h-3"></div></div> Playing</>
        ) : (
          <><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg> Listen</>
        )}
      </button>
    </div>
  </div>
);

const GlobalPlayer = ({ currentEpisode, isPlaying, onTogglePlay }: { currentEpisode: Episode | null; isPlaying: boolean; onTogglePlay: () => void }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentEpisode]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  if (!currentEpisode) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 h-24 bg-black/80 backdrop-blur-xl border-t border-white/10 z-50 flex flex-col">
      <div className="h-1 bg-neutral-800 w-full overflow-hidden">
        <div className="h-full bg-amber-500 transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>
      
      <div className="flex-1 flex items-center justify-between px-4 md:px-8 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <div className="w-12 h-12 bg-amber-500 rounded flex items-center justify-center flex-none shadow-lg shadow-amber-500/20">
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>
          </div>
          <div className="truncate">
            <h4 className="text-white font-bold text-sm truncate">{currentEpisode.title}</h4>
            <p className="text-amber-500 text-[10px] uppercase font-bold tracking-widest">Now Playing</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button onClick={onTogglePlay} className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-black hover:scale-105 active:scale-95 transition-all">
            {isPlaying ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            )}
          </button>
        </div>

        <div className="hidden md:flex flex-1 justify-end items-center gap-4 text-neutral-400 font-mono text-xs">
           <span>{currentEpisode.duration}</span>
           <audio 
             ref={audioRef} 
             src={currentEpisode.audioUrl} 
             onTimeUpdate={handleTimeUpdate}
             onEnded={() => onTogglePlay()}
           />
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [search, setSearch] = useState('');
  const [currentEpisode, setCurrentEpisode] = useState<Episode | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const filteredEpisodes = useMemo(() => {
    return EPISODES.filter(ep => 
      ep.title.toLowerCase().includes(search.toLowerCase()) || 
      ep.description.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const handlePlay = (ep: Episode) => {
    if (currentEpisode?.id === ep.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentEpisode(ep);
      setIsPlaying(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-amber-500 selection:text-black pb-32">
      <style>{`
        @keyframes drift {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-drift {
          animation: drift 20s linear infinite;
        }
      `}</style>

      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-black/60 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-amber-500 rounded flex items-center justify-center font-black text-black text-xl italic">B</div>
            <h1 className="font-black text-lg tracking-tighter uppercase">
              English Bees <span className="text-amber-500">Radio</span>
            </h1>
          </div>

          <div className="flex items-center gap-4">
             <div className="relative hidden sm:block">
                <input 
                  type="text" 
                  placeholder="Search episodes..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-neutral-900 border border-neutral-800 rounded-full py-1.5 px-10 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500/50 w-64 transition-all"
                />
                <svg className="absolute left-3 top-2 text-neutral-500" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
             </div>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-20 pb-12 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-5xl md:text-8xl font-black mb-6 tracking-tighter leading-none">
            FLUENCY STARTS <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 uppercase">In Your Ears</span>
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto mb-10 text-lg">
            Broadcasting the buzz from the heart of the hive. Deep dives into nature, science, and the intricate world of bees.
          </p>
        </div>

        {/* BACKGROUND DECORATION */}
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
          <div className="w-full h-full bg-[radial-gradient(circle_at_center,#F59E0B_0%,transparent_70%)] blur-3xl"></div>
        </div>
      </section>

      {/* EPISODES GRID */}
      <main className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-10">
          <h3 className="text-2xl font-black uppercase tracking-tighter">Latest Episodes</h3>
          <div className="h-px flex-1 mx-8 bg-white/5"></div>
          <span className="text-neutral-500 font-mono text-sm">{filteredEpisodes.length} Items</span>
        </div>

        {filteredEpisodes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEpisodes.map(ep => (
              <EpisodeCard 
                key={ep.id} 
                episode={ep} 
                isPlaying={currentEpisode?.id === ep.id && isPlaying}
                onPlay={() => handlePlay(ep)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 border-2 border-dashed border-neutral-800 rounded-3xl">
            <h4 className="text-neutral-500 text-lg font-bold">No episodes found matching "{search}"</h4>
            <button onClick={() => setSearch('')} className="mt-4 text-amber-500 underline text-sm">Clear search</button>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="max-w-7xl mx-auto px-4 py-12 text-center border-t border-white/5 text-neutral-600 text-[10px] uppercase tracking-widest font-bold">
        &copy; 2023 English Bees Radio. All Rights Reserved. Produced by Beehive Media Group.
      </footer>

      {/* AUDIO PLAYER */}
      <GlobalPlayer 
        currentEpisode={currentEpisode} 
        isPlaying={isPlaying} 
        onTogglePlay={() => setIsPlaying(!isPlaying)}
      />
    </div>
  );
}
