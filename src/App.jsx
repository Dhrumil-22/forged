import React, { useLayoutEffect, useRef, useState, useEffect, useMemo } from 'react';
import gsap from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import CustomCursor from './components/CustomCursor';
import MouseTrail from './components/MouseTrail';
import Hyperspeed from './components/Hyperspeed';

const App = () => {
  const containerRef = useRef(null);
  const textRefs = useRef([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const hyperspeedOptions = useMemo(() => ({
    onSpeedUp: () => {},
    onSlowDown: () => {},
    distortion: 'turbulentDistortion',
    length: 400,
    roadWidth: 10,
    islandWidth: 2,
    lanesPerRoad: 3,
    fov: 90,
    fovSpeedUp: 150,
    speedUp: 2,
    carLightsFade: 0.4,
    totalSideLightSticks: 20,
    lightPairsPerRoadWay: 40,
    shoulderLinesWidthPercentage: 0.05,
    brokenLinesWidthPercentage: 0.1,
    brokenLinesLengthPercentage: 0.5,
    lightStickWidth: [0.12, 0.5],
    lightStickHeight: [1.3, 1.7],
    movingAwaySpeed: [60, 80],
    movingCloserSpeed: [-120, -160],
    carLightsLength: [400 * 0.03, 400 * 0.2],
    carLightsRadius: [0.05, 0.14],
    carWidthPercentage: [0.3, 0.5],
    carShiftX: [-0.8, 0.8],
    carFloorSeparation: [0, 5],
    colors: {
      roadColor: 0x080808,
      islandColor: 0x0a0a0a,
      background: 0x000000,
      shoulderLines: 0x131318,
      brokenLines: 0x131318,
      leftCars: [0xff102a, 0xeb383e, 0xff102a], // Red lights
      rightCars: [0xdc2626, 0x991b1b, 0x7f1d1d], // Red shades
      sticks: 0xdc2626
    }
  }), []);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      textRefs.current.forEach((el, index) => {
        if (!el) return;
        gsap.set(el, { y: 100, opacity: 0, skewY: 7 });
        gsap.to(el, {
          y: 0,
          opacity: 1,
          skewY: 0,
          duration: 1.2,
          delay: 0.5 + index * 0.2,
          ease: "power4.out",
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const addToRefs = (el) => { if (el && !textRefs.current.includes(el)) textRefs.current.push(el); };
  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden font-sans selection:bg-red-600/30 sm:cursor-none flex flex-col transition-colors duration-500">
      <div className="hidden sm:block">
        <CustomCursor />
        <MouseTrail />
      </div>
      
      {/* Hyperspeed WebGL Background */}
      <div className="absolute inset-0 z-0 bg-black">
        <Hyperspeed effectOptions={hyperspeedOptions} />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 w-full h-full flex flex-col pointer-events-none">
        
        {/* Navbar - Interactive elements need pointer-events-auto */}
        <nav className="absolute top-0 left-0 w-full z-50 px-6 md:px-8 py-6 md:py-7 flex items-center justify-between pointer-events-auto">
          <div className="flex items-center">
            <img src="/logo.png" alt="Forged Logo" className="h-[60px] md:h-[80px] w-auto transition-all" style={{ filter: 'brightness(0) invert(1)' }} />
          </div>

          <div className="hidden md:flex items-center gap-7 text-xs font-medium tracking-wide">
            {["About", "AI", "Services", "Projects", "Contact"].map((link) => (
              <a key={link} href="#" className="text-white hover:text-red-600 transition-colors duration-300 relative group">
                {link}
                <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-red-600 transition-all group-hover:w-full"></span>
              </a>
            ))}
            <button 
              onClick={toggleTheme} 
              className={`ml-4 p-2 rounded-sm border border-transparent hover:border-red-600/30 hover:bg-red-600/10 transition-all focus-visible:outline-red-600 text-white`}
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          <div className="flex items-center gap-4 md:hidden text-white">
            <button onClick={toggleTheme} className="p-2" aria-label="Toggle Theme">
              {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="z-[60]" aria-label="Open Menu">
              {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`fixed inset-0 z-[55] flex flex-col items-center justify-center gap-7 md:hidden bg-black/95 pointer-events-auto`}
            >
              {["About", "AI", "Services", "Projects", "Contact"].map((link) => (
                <a key={link} href="#" onClick={() => setIsMenuOpen(false)} className="text-xl font-bold text-white hover:text-red-600 transition-colors uppercase tracking-widest">
                  {link}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content Area */}
        <main className="flex-grow flex flex-col items-center justify-center text-center px-6 select-none z-10 pointer-events-none">
          <div className="flex flex-col gap-2 md:gap-3">
            <div className="overflow-hidden">
              <h1 ref={addToRefs} className="font-serif italic text-lg sm:text-xl md:text-2xl tracking-tight text-white">
                We Forge
              </h1>
            </div>
            
            <div className="overflow-hidden">
              <h2 ref={addToRefs} className="font-techno text-xl sm:text-2xl md:text-3xl font-black tracking-[-0.05em] leading-[1] uppercase text-white">
                SYSTEM THAT
              </h2>
            </div>

            <div className="overflow-hidden py-2">
              <h3 ref={addToRefs} className="font-serif text-xl sm:text-2xl md:text-3xl font-medium italic tracking-tight leading-[1] text-transparent" style={{ WebkitTextStroke: '1.5px white' }}>
                ACHIEVE THE
              </h3>
            </div>
            
            <div className="overflow-hidden pt-2">
              <h4 ref={addToRefs} className="font-inter text-2xl sm:text-3xl md:text-4xl font-black italic tracking-[-0.03em] leading-[1] text-red-600">
                IMPOSSIBLE.
              </h4>
            </div>
          </div>
        </main>

        {/* Interactive Bottom UI */}
        <div className="fixed bottom-6 right-6 md:bottom-7 md:right-8 z-20 flex flex-col items-end gap-4 md:gap-6 w-[calc(100%-48px)] md:w-auto pointer-events-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center group cursor-pointer">
              <div className={`w-6 h-6 md:w-7 md:h-7 rounded-sm border border-white flex items-center justify-center text-[10px] md:text-xs font-bold mr-2 md:mr-3 group-hover:border-red-600 transition-all bg-black/40 backdrop-blur-sm text-white`}>X</div>
              <button className={`bg-red-600 hover:bg-red-700 active:scale-95 px-5 py-3 md:px-6 md:py-4 rounded-sm text-[10px] md:text-xs font-black uppercase tracking-[0.1em] md:tracking-[0.2em] shadow-xl transition-all text-white`}>
                  Check our creative service
              </button>
          </motion.div>
          <button className={`group relative border-2 border-white px-7 py-4 md:px-8 md:py-5 rounded-sm text-xs md:text-sm font-black uppercase tracking-[0.2em] overflow-hidden transition-all shadow-lg w-full md:w-auto text-white hover:text-black`}>
              <span className="relative z-10">Let's Talk</span>
              <div className={`absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-white`}></div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
