import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// --- CUSTOM SVG ICONS ---
const Icons = {
  Home: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  MapPin: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>,
  Coffee: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>,
  GraduationCap: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>,
  Moon: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>,
  Briefcase: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>,
  Building: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>,
  Send: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polyline points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  Play: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>,
  Pause: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>,
  Trash: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>,
  Image: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>,
  Type: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" x2="15" y1="20" y2="20"/><line x1="12" x2="12" y1="4" y2="20"/></svg>,
  Plus: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
};

const statusOptions = {
  home: { label: 'Home', color: 'bg-emerald-500', icon: <Icons.Home /> },
  off: { label: 'Off Campus', color: 'bg-rose-600', icon: <Icons.MapPin /> },
  duty: { label: 'On Duty', color: 'bg-amber-500', icon: <Icons.Briefcase /> },
  class: { label: 'In Class', color: 'bg-blue-500', icon: <Icons.GraduationCap /> },
  campus: { label: 'On Campus', color: 'bg-purple-500', icon: <Icons.Building /> }
};

// Use an environment variable for the API URL if available, else fallback to localhost for dev
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

// --- COMMAND REMOTE COMPONENT ---
const CommandRemote = () => {
  const [status, setStatus] = useState('home');
  const [isSlideshowActive, setIsSlideshowActive] = useState(false);
  const [posters, setPosters] = useState([]);
  const [slideType, setSlideType] = useState('image'); // 'image' or 'text'
  const [newSlideTitle, setNewSlideTitle] = useState('');
  const [newSlideMessage, setNewSlideMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Fetch initial state
  useEffect(() => {
    fetch(`${API_URL}/api/state`)
      .then(res => res.json())
      .then(data => {
        setStatus(data.status);
        setIsSlideshowActive(data.isSlideshowActive);
        setPosters(data.posters || []);
        setIsLoading(false);
      })
      .catch(err => console.error("Error fetching state:", err));
  }, []);

  const syncState = (updates) => {
    fetch(`${API_URL}/api/state`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    }).catch(err => console.error("Error updating state:", err));
  };

  const handleStatusChange = (newStatus) => {
    setStatus(newStatus);
    syncState({ status: newStatus });
  };

  const handleSlideshowToggle = () => {
    const newState = !isSlideshowActive;
    setIsSlideshowActive(newState);
    syncState({ isSlideshowActive: newState });
  };

  const handleAddTextSlide = (e) => {
    e.preventDefault();
    if (!newSlideMessage.trim()) return;
    
    const newSlide = {
      id: Date.now(),
      type: 'text',
      title: newSlideTitle.trim() || 'New Message',
      message: newSlideMessage.trim(),
      date: new Date().toLocaleDateString()
    };
    
    const newPosters = [newSlide, ...posters];
    setPosters(newPosters);
    syncState({ posters: newPosters });
    
    setNewSlideTitle('');
    setNewSlideMessage('');
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    // Convert image to base64 so it can be stored in the Render cloud memory
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result;
      const newSlide = {
        id: Date.now(),
        type: 'image',
        title: file.name,
        url: base64String, // Base64 Data URI
        date: new Date().toLocaleDateString()
      };
      
      const newPosters = [newSlide, ...posters];
      setPosters(newPosters);
      syncState({ posters: newPosters });
    };
    reader.readAsDataURL(file);
  };

  const handleDeleteSlide = (id) => {
    const newPosters = posters.filter(p => p.id !== id);
    setPosters(newPosters);
    syncState({ posters: newPosters });
  };

  if (isLoading) {
    return <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 font-sans flex flex-col items-center gap-6 pb-20">
      {/* COMMAND REMOTE */}
      <div className="max-w-md w-full bg-slate-900 rounded-3xl p-6 border border-white/10 shadow-2xl">
        <h2 className="text-xs font-black uppercase tracking-widest text-indigo-400 mb-4">Command Remote</h2>
        <div className="grid grid-cols-2 gap-3 mb-6">
          {Object.entries(statusOptions).map(([key, opt]) => (
            <button key={key} onClick={() => handleStatusChange(key)} className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${status === key ? 'bg-indigo-600 border-indigo-400' : 'bg-black/40 border-transparent text-slate-500'}`}>
              {opt.icon}
              <span className="text-[10px] font-bold uppercase">{opt.label}</span>
            </button>
          ))}
        </div>
        <button onClick={handleSlideshowToggle} className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-3 ${isSlideshowActive ? 'bg-rose-600 hover:bg-rose-500' : 'bg-emerald-600 hover:bg-emerald-500'} transition-colors`}>
          {isSlideshowActive ? <Icons.Pause /> : <Icons.Play />} {isSlideshowActive ? 'Stop Slideshow' : 'Start Slideshow'}
        </button>
      </div>

      {/* FLYER MANAGEMENT */}
      <div className="max-w-md w-full bg-slate-900 rounded-3xl p-6 border border-white/10 shadow-2xl">
        <h2 className="text-xs font-black uppercase tracking-widest text-indigo-400 mb-4">Slideshow Manager</h2>
        
        <div className="bg-black/40 rounded-2xl p-4 mb-6 border border-white/5">
          <div className="flex gap-2 mb-4">
            <button onClick={() => setSlideType('image')} className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors ${slideType === 'image' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}>
              <Icons.Image /> Image
            </button>
            <button onClick={() => setSlideType('text')} className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors ${slideType === 'text' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}>
              <Icons.Type /> Text
            </button>
          </div>
          
          {slideType === 'image' ? (
             <div className="relative border-2 border-dashed border-slate-700 rounded-xl p-6 text-center hover:border-indigo-500 transition-colors cursor-pointer bg-slate-950/50 hover:bg-slate-900">
               <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" title="Upload Flyer Image" />
               <div className="flex justify-center mb-2 text-slate-500"><Icons.Image /></div>
               <p className="text-xs text-slate-400 font-medium">Click to select image</p>
             </div>
          ) : (
             <form onSubmit={handleAddTextSlide} className="flex flex-col gap-3">
               <input type="text" placeholder="Title (Optional)" value={newSlideTitle} onChange={e => setNewSlideTitle(e.target.value)} className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-indigo-500 text-white placeholder-slate-500" />
               <textarea placeholder="Type your message here..." value={newSlideMessage} onChange={e => setNewSlideMessage(e.target.value)} rows="3" className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-indigo-500 resize-none text-white placeholder-slate-500"></textarea>
               <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 transition-colors py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2">
                 <Icons.Plus /> Add Text Slide
               </button>
             </form>
          )}
        </div>

        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Active Slides ({posters.length})</h3>
        </div>
        
        {posters.length === 0 ? (
          <div className="text-center py-6 text-slate-600 text-xs italic bg-black/20 rounded-xl border border-white/5">No slides in rotation</div>
        ) : (
          <div className="flex gap-3 overflow-x-auto pb-2 snap-x scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
            {posters.map(slide => (
              <div key={slide.id} className="min-w-[140px] h-28 bg-slate-950 rounded-xl border border-slate-800 overflow-hidden relative group snap-start shrink-0 shadow-lg">
                 {slide.type === 'image' ? (
                   <img src={slide.url} alt={slide.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                 ) : (
                   <div className="w-full h-full bg-gradient-to-br from-indigo-900 to-slate-900 p-3 flex flex-col justify-center items-center text-center relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-1 opacity-20"><Icons.Type /></div>
                      <span className="text-xs font-bold w-full line-clamp-1">{slide.title}</span>
                      <span className="text-[10px] text-indigo-300 line-clamp-3 mt-1 leading-tight">{slide.message}</span>
                   </div>
                 )}
                 {slide.type === 'image' && (
                   <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-2">
                     <div className="text-[9px] font-bold truncate">{slide.title}</div>
                   </div>
                 )}
                 <button onClick={() => handleDeleteSlide(slide.id)} className="absolute top-2 right-2 bg-rose-600/90 text-white p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-rose-500 shadow-md transform hover:scale-105" title="Delete Slide">
                   <Icons.Trash />
                 </button>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <div className="text-center opacity-50 text-[10px] uppercase tracking-widest font-bold mt-4">
        Cloud Status: {status} | Render Node Linked
      </div>
    </div>
  );
};

// --- KIOSK DISPLAY COMPONENT ---
const KioskDisplay = () => {
  const [status, setStatus] = useState('home');
  const [isSlideshowActive, setIsSlideshowActive] = useState(false);
  const [posters, setPosters] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Poll for state changes every 3 seconds
  useEffect(() => {
    const fetchState = () => {
      fetch(`${API_URL}/api/state`)
        .then(res => res.json())
        .then(data => {
          setStatus(data.status);
          setIsSlideshowActive(data.isSlideshowActive);
          setPosters(data.posters || []);
        })
        .catch(err => console.error("Error fetching display state:", err));
    };

    fetchState();
    const pollInterval = setInterval(fetchState, 3000);
    return () => clearInterval(pollInterval);
  }, []);

  // Slideshow rotation
  useEffect(() => {
    if (!isSlideshowActive || posters.length === 0) return;
    const rotateInterval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % posters.length);
    }, 5000); // 5 seconds per slide
    return () => clearInterval(rotateInterval);
  }, [isSlideshowActive, posters.length]);

  // If there are no active flyers to show
  if (posters.length === 0) {
    return (
      <div className="w-screen h-screen flex flex-col items-center justify-center bg-slate-950 text-slate-600">
         <div className="mb-6 opacity-50"><Icons.Image /></div>
         <h1 className="text-3xl font-bold uppercase tracking-widest">StatusLink RA</h1>
         <p className="text-sm mt-4 opacity-50">No active flyers to display</p>
      </div>
    );
  }

  // Ensure index is always safe
  const safeIndex = currentIndex % posters.length;
  const activeSlide = posters[safeIndex];
  if (!activeSlide) return <div className="w-screen h-screen bg-black"></div>;

  return (
    <div className="w-screen h-screen bg-black text-white overflow-hidden flex items-center justify-center relative">
       {activeSlide.type === 'image' ? (
         <img src={activeSlide.url} alt="Slide" className="w-full h-full object-cover" />
       ) : (
         <div className="w-full h-full bg-gradient-to-br from-indigo-900 to-slate-900 flex flex-col items-center justify-center p-20 text-center">
            <h1 className="text-7xl font-bold mb-10">{activeSlide.title}</h1>
            <p className="text-5xl text-indigo-200 leading-tight">{activeSlide.message}</p>
         </div>
       )}
       {/* Small progress indicator at bottom */}
       <div className="absolute bottom-0 inset-x-0 h-2 bg-white/10 flex">
         {posters.map((_, idx) => (
           <div key={idx} className={`flex-1 h-full transition-all duration-500 ${idx === safeIndex ? 'bg-indigo-500' : 'bg-transparent'}`}></div>
         ))}
       </div>
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CommandRemote />} />
        <Route path="/display" element={<KioskDisplay />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
