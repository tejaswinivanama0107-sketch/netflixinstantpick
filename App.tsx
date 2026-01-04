
import React, { useState, useEffect, useRef } from 'react';
import { Step, Genre, Runtime, Recommendation } from './types';
import { fetchRecommendations } from './services/geminiService';

// --- Navbar ---
const Navbar: React.FC = () => (
  <nav className="fixed top-0 left-0 w-full z-[100] px-12 py-5 flex items-center justify-between bg-gradient-to-b from-black/90 to-transparent transition-all">
    <div className="flex items-center gap-10">
      <h1 className="text-3xl font-extrabold tracking-tighter text-[#E50914] cursor-pointer">NETFLIX</h1>
      <ul className="hidden lg:flex gap-5 text-sm font-medium text-gray-300">
        <li className="text-white cursor-pointer hover:text-gray-300 transition">Home</li>
        <li className="cursor-pointer hover:text-gray-300 transition">TV Shows</li>
        <li className="cursor-pointer hover:text-gray-300 transition">Movies</li>
        <li className="cursor-pointer hover:text-gray-300 transition">New & Popular</li>
        <li className="cursor-pointer hover:text-gray-300 transition">My List</li>
      </ul>
    </div>
    <div className="flex items-center gap-6">
      <button className="text-white hover:opacity-70 transition"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg></button>
      <div className="w-8 h-8 bg-blue-600 rounded-sm cursor-pointer shadow-md"></div>
    </div>
  </nav>
);

// --- Content Row Placeholder ---
const ContentRow: React.FC<{ title: string }> = ({ title }) => (
  <section className="px-12 py-4 mb-8">
    <h3 className="text-xl font-bold mb-4 text-gray-200">{title}</h3>
    <div className="flex gap-2 overflow-x-auto scrollbar-hide">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="flex-shrink-0 w-64 aspect-video bg-gray-800 rounded-md overflow-hidden hover:scale-105 transition-transform cursor-pointer shadow-lg relative group">
          <img src={`https://picsum.photos/seed/${title}-${i}/400/225`} className="w-full h-full object-cover opacity-80" alt="Thumbnail" />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
          </div>
        </div>
      ))}
    </div>
  </section>
);

// --- Cinematic Intro Transition ---
const IntroView: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 6000); // 6 second intro
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="absolute inset-0 z-50 bg-black flex items-center justify-center animate-[fadeIn_0.5s_ease-out]">
      <video
        ref={videoRef}
        src="https://assets.mixkit.co/videos/preview/mixkit-curtain-opening-in-the-theatre-4351-large.mp4"
        autoPlay
        muted
        playsInline
        className="w-full h-full object-cover opacity-60"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="w-32 h-[1px] bg-[#E50914] mb-4 animate-[expand_2s_ease-in-out_infinite]"></div>
        <h2 className="text-4xl md:text-5xl font-thin tracking-[0.5em] uppercase text-white animate-pulse">
          Your Curated Preview
        </h2>
        <div className="w-32 h-[1px] bg-[#E50914] mt-4 animate-[expand_2s_ease-in-out_infinite]"></div>
      </div>
      <style>{`
        @keyframes expand {
          0% { width: 0; opacity: 0; }
          50% { width: 150px; opacity: 1; }
          100% { width: 0; opacity: 0; }
        }
      `}</style>
    </div>
  );
};

// --- Instant Pick Hero Section ---
const InstantPickSection: React.FC<{
  step: Step,
  onStart: () => void,
  onGenre: (g: Genre) => void,
  onRuntime: (r: Runtime) => void,
  results: Recommendation[],
  onReset: () => void,
  onIntroComplete: () => void
}> = ({ step, onStart, onGenre, onRuntime, results, onReset, onIntroComplete }) => {
  return (
    <section className="relative w-full min-h-[70vh] flex flex-col justify-center px-12 py-20 mb-12 bg-gradient-to-r from-black via-[#1a1a1a] to-black border-y border-white/5 shadow-inner overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[#E50914] blur-[150px] opacity-10 rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-5xl w-full">
        {step === 'idle' && (
          <div className="animate-[fadeIn_0.6s_ease-out]">
            <div className="flex items-center gap-2 text-[#E50914] mb-4">
              <span className="text-xs font-bold tracking-[0.2em] uppercase bg-[#E50914]/10 px-3 py-1 rounded-full border border-[#E50914]/30">New Feature</span>
              <div className="h-[1px] w-12 bg-[#E50914]/30"></div>
            </div>
            <h2 className="text-6xl font-extrabold mb-6 tracking-tight leading-tight">Instant Pick: AI Powered <br /><span className="text-white/40">Decision Engine</span></h2>
            <p className="text-xl text-gray-400 max-w-xl mb-10 font-light leading-relaxed">
              Drowning in choices while your food gets cold? Select two filters and let our AI present the perfect match—zero spoilers, pure atmosphere.
            </p>
            <button 
              onClick={onStart}
              className="px-10 py-4 bg-white text-black text-lg font-bold rounded-md hover:bg-gray-200 transition-all flex items-center gap-3 active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
              Start Instant Pick
            </button>
          </div>
        )}

        {step === 'genre' && (
          <div className="animate-[fadeIn_0.5s_ease-out]">
            <h3 className="text-3xl font-bold mb-8">What's the vibe today?</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {Object.values(Genre).map(g => (
                <button 
                  key={g} 
                  onClick={() => onGenre(g)}
                  className="p-6 bg-white/5 border border-white/10 rounded-xl text-lg font-medium hover:bg-white/15 hover:border-white/30 transition-all active:scale-95"
                >
                  {g}
                </button>
              ))}
            </div>
            <button onClick={onReset} className="mt-8 text-sm text-gray-500 hover:text-white transition">Cancel</button>
          </div>
        )}

        {step === 'runtime' && (
          <div className="animate-[fadeIn_0.5s_ease-out]">
            <h3 className="text-3xl font-bold mb-8">How much time do you have?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl">
              {Object.values(Runtime).map(r => (
                <button 
                  key={r} 
                  onClick={() => onRuntime(r)}
                  className="p-8 bg-white/5 border border-white/10 rounded-xl text-xl font-medium hover:bg-white/15 hover:border-white/30 transition-all text-left flex flex-col gap-2 active:scale-95"
                >
                  <span className="text-white">{r}</span>
                  <span className="text-xs text-gray-500 uppercase tracking-widest font-bold">Duration</span>
                </button>
              ))}
            </div>
            <button onClick={onReset} className="mt-8 text-sm text-gray-500 hover:text-white transition">Back</button>
          </div>
        )}

        {step === 'loading' && (
          <div className="flex flex-col items-center justify-center py-20 animate-pulse">
            <div className="w-16 h-16 border-4 border-t-[#E50914] border-white/10 rounded-full animate-spin mb-6"></div>
            <p className="text-2xl font-light text-gray-400">Consulting the content library...</p>
          </div>
        )}

        {step === 'intro' && (
          <IntroView onComplete={onIntroComplete} />
        )}

        {step === 'results' && (
          <ResultsGrid results={results} onReset={onReset} />
        )}
      </div>
    </section>
  );
};

// --- Recommendation Card with Specific BGM & Video ---
const RecommendationCard: React.FC<{ item: Recommendation, isActive: boolean, onActivate: () => void }> = ({ item, isActive, onActivate }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (isActive) {
      if (videoRef.current) videoRef.current.play().catch(() => {});
      if (audioRef.current) {
        audioRef.current.volume = 0;
        audioRef.current.play().catch(() => {});
        // Fade in audio
        let v = 0;
        const fade = setInterval(() => {
          v += 0.05;
          if (audioRef.current) audioRef.current.volume = v;
          if (v >= 0.4) clearInterval(fade);
        }, 50);
      }
    } else {
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    }
  }, [isActive]);

  return (
    <div 
      onMouseEnter={onActivate}
      className={`relative flex-shrink-0 group rounded-lg overflow-hidden transition-all duration-700 h-[450px] cursor-pointer ${isActive ? 'w-[450px] ring-2 ring-white/20 shadow-2xl z-20' : 'w-64 grayscale opacity-40 z-10'}`}
    >
      <video 
        ref={videoRef}
        src={item.videoUrl} 
        muted 
        loop 
        playsInline 
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${isActive ? 'opacity-100' : 'opacity-0'}`}
      />
      <img src={item.imageUrl} className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${isActive ? 'opacity-0' : 'opacity-100'}`} alt={item.title} />
      <audio ref={audioRef} src={item.bgmUrl} loop />
      
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>

      <div className={`absolute bottom-0 left-0 w-full p-8 transition-all duration-500 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <div className="flex items-center gap-2 mb-2 text-xs font-bold text-green-400">
          <span>98% Match</span>
          <span className="text-gray-400">•</span>
          <span className="text-gray-400">{item.year}</span>
          <span className="text-gray-400">•</span>
          <span className="text-gray-300 border border-gray-600 px-1 rounded-sm">{item.rating}</span>
        </div>
        <h4 className="text-4xl font-black mb-3 leading-none tracking-tight">{item.title}</h4>
        <p className="text-sm text-gray-300 font-light line-clamp-2 mb-6 max-w-sm">{item.description}</p>
        
        <div className="flex gap-2">
          <button className="flex-1 bg-white text-black py-2.5 rounded font-bold hover:bg-gray-200 transition active:scale-95">Play Now</button>
          <button className="w-12 h-10 flex items-center justify-center bg-white/20 text-white rounded font-bold hover:bg-white/30 transition backdrop-blur-md active:scale-95">+</button>
        </div>
      </div>
    </div>
  );
};

const ResultsGrid: React.FC<{ results: Recommendation[], onReset: () => void }> = ({ results, onReset }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="animate-[fadeIn_0.5s_ease-out] w-full">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h3 className="text-4xl font-bold mb-2">The Perfect Matches</h3>
          <p className="text-gray-500">Hover a card to feel the atmosphere.</p>
        </div>
        <button onClick={onReset} className="px-6 py-2 rounded-full border border-white/10 hover:bg-white/5 transition flex items-center gap-2 text-sm">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
          New Pick
        </button>
      </div>

      <div className="flex gap-4 items-center overflow-x-auto scrollbar-hide py-4 px-2">
        {results.map((item, i) => (
          <RecommendationCard 
            key={i} 
            item={item} 
            isActive={i === activeIndex} 
            onActivate={() => setActiveIndex(i)} 
          />
        ))}
      </div>
    </div>
  );
};

// --- Main App ---
export default function App() {
  const [step, setStep] = useState<Step>('idle');
  const [selectedGenre, setSelectedGenre] = useState<Genre | null>(null);
  const [results, setResults] = useState<Recommendation[]>([]);

  const handleStart = () => setStep('genre');
  const handleGenre = (g: Genre) => {
    setSelectedGenre(g);
    setStep('runtime');
  };
  const handleRuntime = async (r: Runtime) => {
    setStep('loading');
    try {
      const data = await fetchRecommendations(selectedGenre!, r);
      setResults(data);
      setStep('intro'); // Transition to cinematic intro before showing results
    } catch (e) {
      console.error(e);
      setStep('idle');
    }
  };
  const handleIntroComplete = () => {
    setStep('results');
  };
  const handleReset = () => {
    setStep('idle');
    setResults([]);
    setSelectedGenre(null);
  };

  return (
    <div className="bg-[#141414] min-h-screen text-white font-sans selection:bg-[#E50914]">
      <Navbar />
      
      {/* Fake Hero Slider Start */}
      <section className="relative w-full h-[85vh] overflow-hidden mb-[-50px]">
        <img src="https://picsum.photos/id/23/1920/1080" className="w-full h-full object-cover brightness-50 cinematic-zoom" alt="Hero" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-black/30"></div>
        <div className="absolute bottom-[25%] left-12 max-w-2xl">
          <h2 className="text-7xl font-black mb-6 tracking-tighter">THE WHISPER</h2>
          <p className="text-xl mb-8 font-light text-gray-200">A haunting journey through the forgotten tunnels of London. Secrets never stay buried for long.</p>
          <div className="flex gap-3">
            <button className="px-8 py-3 bg-white text-black font-bold rounded flex items-center gap-2 hover:bg-gray-200 transition"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg> Play</button>
            <button className="px-8 py-3 bg-white/20 text-white font-bold rounded backdrop-blur-md hover:bg-white/30 transition">More Info</button>
          </div>
        </div>
      </section>

      {/* Blended Feature Section */}
      <InstantPickSection 
        step={step}
        onStart={handleStart}
        onGenre={handleGenre}
        onRuntime={handleRuntime}
        results={results}
        onReset={handleReset}
        onIntroComplete={handleIntroComplete}
      />

      {/* Traditional Content Rows */}
      <ContentRow title="Trending Now" />
      <ContentRow title="Watch It Again" />
      <ContentRow title="Award-Winning Drama" />
      <ContentRow title="Gritty Crime Thrillers" />

      <footer className="py-20 px-12 text-gray-600 border-t border-white/5 bg-black/20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mb-12">
          <ul className="text-sm space-y-3"><li>Audio Description</li><li>Help Center</li><li>Gift Cards</li><li>Media Center</li></ul>
          <ul className="text-sm space-y-3"><li>Investor Relations</li><li>Jobs</li><li>Terms of Use</li><li>Privacy</li></ul>
          <ul className="text-sm space-y-3"><li>Legal Notices</li><li>Cookie Preferences</li><li>Corporate Information</li><li>Contact Us</li></ul>
        </div>
        <p className="text-xs">© 1997-2025 Netflix, Inc. Built for Demonstration Purposes only.</p>
      </footer>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }
        .cinematic-zoom { animation: zoom 30s infinite alternate ease-in-out; }
        @keyframes zoom { from { transform: scale(1); } to { transform: scale(1.1); } }
      `}</style>
    </div>
  );
}
