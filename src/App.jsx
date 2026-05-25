import React, { useLayoutEffect, useRef, useState, useEffect, useMemo } from 'react';
import gsap from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import CustomCursor from './components/CustomCursor';
import MouseTrail from './components/MouseTrail';
import Hyperspeed from './components/Hyperspeed';
import Shuffle from './components/Shuffle';
import DotGrid from './components/DotGrid';

const App = () => {
  const containerRef = useRef(null);
  const spiralRef = useRef(null);
  const orbsRef = useRef([]);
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
      leftCars: [0xff102a, 0xeb383e, 0xff102a],
      rightCars: [0xdc2626, 0x991b1b, 0x7f1d1d],
      sticks: 0xdc2626
    }
  }), []);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.to(spiralRef.current, { rotate: 360, duration: 60, repeat: -1, ease: "none" });
      gsap.to(spiralRef.current, { scale: 1.05, duration: 4, repeat: -1, yoyo: true, ease: "sine.inOut" });

      const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        const xPos = (clientX / window.innerWidth) - 0.5;
        const yPos = (clientY / window.innerHeight) - 0.5;
        orbsRef.current.forEach((orb, i) => {
          if (!orb) return;
          gsap.to(orb, { x: xPos * 60 * (i + 1), y: yPos * 60 * (i + 1), duration: 2, ease: "power2.out" });
        });
      };
      window.addEventListener('mousemove', handleMouseMove);

      orbsRef.current.forEach((orb) => {
        if (!orb) return;
        gsap.to(orb, { x: "+=random(-80, 80)", y: "+=random(-80, 80)", duration: 15, repeat: -1, yoyo: true, ease: "sine.inOut" });
      });

      return () => window.removeEventListener('mousemove', handleMouseMove);
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const addToOrbs = (el) => { if (el && !orbsRef.current.includes(el)) orbsRef.current.push(el); };
  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden font-sans selection:bg-red-600/30 sm:cursor-none flex flex-col transition-colors duration-500">
      <div className="hidden sm:block">
        <CustomCursor />
        <MouseTrail />
      </div>
      
      {/* Background Layer 1: Hyperspeed */}
      <div className="absolute inset-0 z-0 bg-black">
        <Hyperspeed effectOptions={hyperspeedOptions} />
      </div>

      {/* Background Layer 2: DotGrid */}
      <div className="absolute inset-0 z-1 opacity-40">
        <DotGrid 
            dotSize={2}
            gap={30}
            baseColor={theme === 'dark' ? 'rgba(220, 38, 38, 0.15)' : 'rgba(220, 38, 38, 0.2)'}
            activeColor="#dc2626"
            proximity={120}
            shockRadius={200}
            returnDuration={1.5}
        />
      </div>

      {/* Background Layer 3: Orbs */}
      <div className="absolute inset-0 z-2 overflow-hidden pointer-events-none">
        <div ref={addToOrbs} className={`glow-orb w-[400px] h-[400px] md:w-[900px] md:h-[900px] bg-red-600 top-[-100px] left-[-100px] ${theme === 'dark' ? 'opacity-[0.15]' : 'opacity-[0.08]'}`} />
        <div ref={addToOrbs} className={`glow-orb w-[300px] h-[300px] md:w-[700px] md:h-[700px] bg-red-900 bottom-[-50px] right-[5%] ${theme === 'dark' ? 'opacity-[0.08]' : 'opacity-[0.04]'}`} />
      </div>

      {/* Background Layer 4: Spiral */}
      <div ref={spiralRef} className={`absolute right-[-100px] md:right-[-150px] top-[150px] md:top-[100px] z-3 pointer-events-none filter ${theme === 'dark' ? 'drop-shadow-[0_0_30px_rgba(220,38,38,0.3)]' : 'drop-shadow-[0_0_20px_rgba(220,38,38,0.1)]'}`}>
        <svg width="400" height="400" className="md:w-[800px] md:h-[800px]" viewBox="0 0 800 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="redSpiral" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#dc2626" />
              <stop offset="100%" stopColor="#7f1d1d" />
            </linearGradient>
          </defs>
          {[...Array(3)].map((_, j) => (
            <g key={j} transform={`rotate(${j * 120} 400 400)`}>
              {[...Array(20)].map((_, i) => (
                <ellipse key={i} cx="400" cy="400" rx={100 + i*6} ry={50 + i*3} stroke="url(#redSpiral)" strokeWidth="0.8" opacity={0.12 + i*0.005} transform={`rotate(${i * 12} 400 400)`} />
              ))}
            </g>
          ))}
        </svg>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 w-full h-full flex flex-col pointer-events-none">
        
        {/* Navbar */}
        <nav className="absolute top-0 left-0 w-full z-50 px-6 md:px-8 py-6 md:py-7 flex items-center justify-between pointer-events-auto">
          <div className="flex items-center">
            <img src="/logo.png" alt="Forged Logo" className="h-[60px] md:h-[80px] w-auto transition-all" style={{ filter: theme === 'dark' ? 'brightness(0) invert(1)' : 'brightness(1) invert(0)' }} />
          </div>

          <div className="hidden md:flex items-center gap-7 text-xs font-medium tracking-wide">
            {["About", "AI", "Services", "Projects", "Contact"].map((link) => (
              <a key={link} href="#" className={`${theme === 'dark' ? 'text-white' : 'text-black'} hover:text-red-600 transition-colors duration-300 relative group`}>
                {link}
                <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-red-600 transition-all group-hover:w-full"></span>
              </a>
            ))}
            <button onClick={toggleTheme} className={`ml-4 p-2 rounded-sm border border-transparent hover:border-red-600/30 hover:bg-red-600/10 transition-all ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          <div className="flex items-center gap-4 md:hidden">
            <button onClick={toggleTheme} className={`p-2 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
              {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={`z-[60] ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
              {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`fixed inset-0 z-[55] flex flex-col items-center justify-center gap-7 md:hidden ${theme === 'dark' ? 'bg-black/95' : 'bg-white/95'} pointer-events-auto`}
            >
              {["About", "AI", "Services", "Projects", "Contact"].map((link) => (
                <a key={link} href="#" onClick={() => setIsMenuOpen(false)} className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-black'} hover:text-red-600 transition-colors uppercase tracking-widest`}>
                  {link}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content Area: Now using Shuffle Animation */}
        <main className="flex-grow flex flex-col items-center justify-center text-center px-6 select-none z-10 pointer-events-none">
          <div className="flex flex-col gap-2 md:gap-3">
            <Shuffle 
                text="We Forge"
                tag="h1"
                className="font-serif italic text-lg sm:text-xl md:text-2xl tracking-tight"
                shuffleDirection="up"
                duration={0.5}
                colorTo={theme === 'dark' ? '#ffffff' : '#111111'}
            />
            
            <Shuffle 
                text="SYSTEM THAT"
                tag="h2"
                className="font-techno text-xl sm:text-2xl md:text-3xl font-black tracking-[-0.05em] leading-[1] uppercase"
                shuffleDirection="down"
                duration={0.6}
                stagger={0.05}
                colorTo={theme === 'dark' ? '#ffffff' : '#111111'}
            />

            <Shuffle 
                text="ACHIEVE THE"
                tag="h3"
                className="font-serif text-xl sm:text-2xl md:text-3xl font-medium italic tracking-tight leading-[1] text-outline"
                style={{ WebkitTextStroke: theme === 'dark' ? '1.5px white' : '1.5px black' }}
                shuffleDirection="right"
                duration={0.7}
                stagger={0.06}
            />
            
            <Shuffle 
                text="IMPOSSIBLE."
                tag="h4"
                className="font-inter text-2xl sm:text-3xl md:text-4xl font-black italic tracking-[-0.03em] leading-[1] text-red-600"
                shuffleDirection="left"
                duration={0.8}
                stagger={0.08}
                shuffleTimes={2}
            />
          </div>
        </main>

        {/* Interactive Bottom UI */}
        <div className="fixed bottom-6 right-6 md:bottom-7 md:right-8 z-20 flex flex-col items-end gap-4 md:gap-6 w-[calc(100%-48px)] md:w-auto pointer-events-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center group cursor-pointer">
              <div className={`w-6 h-6 md:w-7 md:h-7 rounded-sm border border-current flex items-center justify-center text-[10px] md:text-xs font-bold mr-2 md:mr-3 group-hover:border-red-600 transition-all bg-opacity-40 backdrop-blur-sm ${theme === 'dark' ? 'bg-black text-white' : 'bg-white text-black'}`}>X</div>
              <button className="bg-red-600 hover:bg-red-700 active:scale-95 px-5 py-3 md:px-6 md:py-4 rounded-sm text-[10px] md:text-xs font-black uppercase tracking-[0.1em] md:tracking-[0.2em] shadow-lg transition-all text-white">
                  Check our creative service
              </button>
          </motion.div>
          <button className={`group relative border-2 px-7 py-4 md:px-8 md:py-5 rounded-sm text-xs md:text-sm font-black uppercase tracking-[0.2em] overflow-hidden transition-all shadow-lg w-full md:w-auto ${theme === 'dark' ? 'border-white text-white hover:text-black' : 'border-black text-black hover:text-white'}`}>
              <span className="relative z-10">Let's Talk</span>
              <div className={`absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ${theme === 'dark' ? 'bg-white' : 'bg-black'}`}></div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
