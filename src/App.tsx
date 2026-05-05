import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SalonCharacter } from './components/SalonCharacter';
import { ToolBar } from './components/ToolBar';
import { ColorPalette } from './components/ColorPalette';
import { StyleSelector } from './components/StyleSelector';
import { SalonState, HairStyle } from './types';
import { Sparkles, Heart, Trash2, Camera, RotateCcw } from 'lucide-react';

const INITIAL_STATE: SalonState = {
  length: 80,
  color: '#3D2B1F',
  style: 'straight',
  accessories: [],
  background: 'rose',
};

export default function App() {
  const [state, setState] = useState<SalonState>(INITIAL_STATE);
  const [gallery, setGallery] = useState<SalonState[]>([]);
  const [showGallery, setShowGallery] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('salon_gallery');
    if (saved) setGallery(JSON.parse(saved));
  }, []);

  const handleCut = () => {
    setState(prev => ({
      ...prev,
      length: Math.max(0, prev.length - 10)
    }));
  };

  const handleReset = () => {
    setState(INITIAL_STATE);
  };

  const handleSave = () => {
    const newGallery = [state, ...gallery].slice(0, 8);
    setGallery(newGallery);
    localStorage.setItem('salon_gallery', JSON.stringify(newGallery));
    // Brief visual feedback could go here
  };

  const removeFromGallery = (index: number) => {
    const updated = gallery.filter((_, i) => i !== index);
    setGallery(updated);
    localStorage.setItem('salon_gallery', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen flex flex-col font-sans overflow-hidden bg-[#faf8f6]">
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
         <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-rose-50 blur-[120px]" />
         <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-amber-50 blur-[120px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 py-8 text-center">
        <motion.div
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           className="inline-block"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-slate-400 mb-2 block">Premium Experience</span>
          <h1 className="text-5xl font-serif italic text-slate-800">Aura Salon</h1>
          <div className="h-0.5 w-12 bg-rose-200 mx-auto mt-4" />
        </motion.div>
      </header>

      <main className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 px-6 max-w-7xl mx-auto w-full pb-12">
        {/* Left Side: Controls */}
        <div className="lg:col-span-3 flex flex-col justify-center space-y-8 order-2 lg:order-1">
          <div className="glass-panel p-6 rounded-3xl">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
              <Sparkles className="w-3 h-3" /> Select Color
            </h3>
            <ColorPalette 
              currentColor={state.color} 
              onSelect={(color) => setState(prev => ({ ...prev, color }))} 
            />
          </div>

          <div className="glass-panel p-6 rounded-3xl">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
               Shape & Fall
            </h3>
            <div className="space-y-4">
              <label className="text-sm text-slate-500 block">Length Control</label>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={state.length}
                onChange={(e) => setState(prev => ({ ...prev, length: parseInt(e.target.value) }))}
                className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-rose-400"
              />
            </div>
          </div>
        </div>

        {/* Center: Character Stage */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center order-1 lg:order-2 py-4">
          <div className="relative w-full">
            <SalonCharacter 
              length={state.length} 
              color={state.color} 
              style={state.style} 
            />
          </div>
          
          <div className="w-full max-w-lg mt-8">
            <StyleSelector 
              currentStyle={state.style} 
              onSelect={(style) => setState(prev => ({ ...prev, style, length: style === 'pixie' ? 10 : style === 'bob' ? 30 : prev.length }))} 
            />
          </div>
        </div>

        {/* Right Side: Tools & Navigation */}
        <div className="lg:col-span-3 flex flex-col justify-center order-3 space-y-8">
           <div className="glass-panel p-6 rounded-3xl min-h-[300px] flex flex-col relative">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <Heart className="w-3 h-3" /> Your Gallery
                </h3>
                <span className="text-[10px] bg-slate-800 text-white px-2 py-0.5 rounded-full">{gallery.length}/8</span>
              </div>
              
              <div className="grid grid-cols-2 gap-3 overflow-y-auto max-h-[350px] pr-2 custom-scrollbar">
                <AnimatePresence initial={false}>
                  {gallery.length === 0 ? (
                    <div className="col-span-2 flex flex-col items-center justify-center py-12 opacity-30 text-center">
                      <Camera className="w-8 h-8 mb-2" />
                      <p className="text-xs uppercase tracking-wider">No snaps yet</p>
                    </div>
                  ) : (
                    gallery.map((look, i) => (
                      <motion.div
                        key={i}
                        layout
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        className="relative group aspect-square bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100"
                      >
                         <div className="scale-[0.4] origin-top">
                           <SalonCharacter {...look} />
                         </div>
                         <button 
                            onClick={() => removeFromGallery(i)}
                            className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                         >
                           <Trash2 className="text-white w-5 h-5 hover:text-rose-400" />
                         </button>
                         <button 
                            onClick={() => setState(look)}
                            className="absolute bottom-1 right-1 bg-white/80 p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
                         >
                           <RotateCcw className="w-3 h-3 text-slate-600" />
                         </button>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>
           </div>
        </div>
      </main>

      {/* Fixed Floating ToolBar */}
      <ToolBar onCut={handleCut} onReset={handleReset} onSave={handleSave} />

      {/* Footer Branding */}
      <footer className="relative z-10 py-6 px-12 border-t border-slate-100/50 flex justify-between items-center text-slate-400 text-[10px] uppercase tracking-widest">
        <div>Proprietary Styling Engine v1.0</div>
        <div>Crafted for Aura Luxury</div>
      </footer>
    </div>
  );
}
