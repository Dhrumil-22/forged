import React, { useLayoutEffect, useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import CustomCursor from './components/CustomCursor';
import MouseTrail from './components/MouseTrail';

const App = () => {
  const containerRef = useRef(null);
  const textRefs = useRef([]);
  const rippleRefs = useRef([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // Hero Text Reveals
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

      // Ambient Ripple Animation
      rippleRefs.current.forEach((ripple, i) => {
        if (!ripple) return;
        gsap.to(ripple, {
          scale: 1.05,
          y: "-=20",
          duration: 4 + i,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
      });

      // Mouse Parallax for ripples
      const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        const xPos = (clientX / window.innerWidth) - 0.5;
        const yPos = (clientY / window.innerHeight) - 0.5;

        rippleRefs.current.forEach((ripple, i) => {
          if (!ripple) return;
          gsap.to(ripple, {
            x: xPos * (i + 1) * 30,
            y: yPos * (i + 1) * 20,
            duration: 2,
            ease: "power2.out"
          });
        });
      };

      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const addToRefs = (el) => { if (el && !textRefs.current.includes(el)) textRefs.current.push(el); };
  const addToRipples = (el) => { if (el && !rippleRefs.current.includes(el)) rippleRefs.current.push(el); };
  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden font-sans selection:bg-red-600/30 sm:cursor-none flex flex-col transition-colors duration-500">
      <div className="hidden sm:block">
        <CustomCursor />
        <MouseTrail />
      </div>

      {/* Highnote-inspired Ripple Background */}
      <div className="ripple-container">
        {/* Layered concentric circles to match the screenshot structure */}
        <div ref={addToRipples} className={`ripple-arc w-[180vw] h-[180vw] bottom-[-100vw] ${theme === 'dark' ? 'bg-red-950/20' : 'bg-red-50/50'}`} />
        <div ref={addToRipples} className={`ripple-arc w-[140vw] h-[140vw] bottom-[-80vw] ${theme === 'dark' ? 'bg-red-900/30' : 'bg-red-100/40'}`} />
        <div ref={addToRipples} className={`ripple-arc w-[100vw] h-[100vw] bottom-[-60vw] ${theme === 'dark' ? 'bg-red-800/40' : 'bg-red-200/30'}`} />
        <div ref={addToRipples} className={`ripple-arc w-[70vw] h-[70vw] bottom-[-40vw] ${theme === 'dark' ? 'bg-red-600/50' : 'bg-red-300/20'}`} />
      </div>

      {/* Navbar */}
      <nav className="absolute top-0 left-0 w-full z-50 px-6 md:px-8 py-6 md:py-7 flex items-center justify-between">
        <div className="flex items-center">
          <img src="/logo.png" alt="Forged Logo" className="h-[60px] md:h-[80px] w-auto transition-all" style={{ filter: theme === 'dark' ? 'brightness(0) invert(1)' : 'brightness(1) invert(0)' }} />
        </div>

        <div className="hidden md:flex items-center gap-7 text-xs font-medium tracking-wide">
          {["About", "AI", "Services", "Projects", "Contact"].map((link) => (
            <a key={link} href="#" className="hover:text-red-600 transition-colors duration-300 relative group">
              {link}
              <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-red-600 transition-all group-hover:w-full"></span>
            </a>
          ))}
          <button onClick={toggleTheme} className="ml-4 p-2 rounded-sm border border-transparent hover:border-red-600/30 hover:bg-red-600/10 transition-all" aria-label="Toggle Theme">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        <div className="flex items-center gap-4 md:hidden text-white">
          <button onClick={toggleTheme} className="p-2" aria-label="Toggle Theme">
            {theme === 'dark' ? <Sun size={24} className="text-white" /> : <Moon size={24} className="text-black" />}
          </button>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="z-[60]" aria-label="Open Menu">
            {isMenuOpen ? <X size={32} className={theme === 'dark' ? 'text-white' : 'text-black'} /> : <Menu size={32} className={theme === 'dark' ? 'text-white' : 'text-black'} />}
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col items-center justify-center text-center px-6 select-none z-10">
        <div className="flex flex-col gap-2 md:gap-3">
          <div className="overflow-hidden">
            <h1 ref={addToRefs} className="font-serif italic text-lg sm:text-xl md:text-2xl tracking-tight">
              We Forge
            </h1>
          </div>
          
          <div className="overflow-hidden">
            <h2 ref={addToRefs} className="font-techno text-xl sm:text-2xl md:text-3xl font-black tracking-[-0.05em] leading-[1] uppercase">
              SYSTEM THAT
            </h2>
          </div>

          <div className="overflow-hidden py-2">
            <h3 ref={addToRefs} className="font-serif text-xl sm:text-2xl md:text-3xl font-medium italic tracking-tight leading-[1]" style={{ WebkitTextStroke: theme === 'dark' ? '1.5px white' : '1.5px black', color: 'transparent' }}>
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
      <div className="fixed bottom-6 right-6 md:bottom-7 md:right-8 z-20 flex flex-col items-end gap-4 md:gap-6 w-[calc(100%-48px)] md:w-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center group cursor-pointer">
            <div className={`w-6 h-6 md:w-7 md:h-7 rounded-sm border border-current flex items-center justify-center text-[10px] md:text-xs font-bold mr-2 md:mr-3 group-hover:border-red-600 transition-all bg-opacity-40 backdrop-blur-sm ${theme === 'dark' ? 'bg-black text-white' : 'bg-white text-black'}`}>X</div>
            <button className="bg-red-600 hover:bg-red-700 active:scale-95 px-5 py-3 md:px-6 md:py-4 rounded-sm text-[10px] md:text-xs font-black uppercase tracking-[0.1em] md:tracking-[0.2em] shadow-lg transition-all text-white">
                Check our creative service
            </button>
        </motion.div>
        <button className={`group relative border-2 px-7 py-4 md:px-8 md:py-5 rounded-sm text-xs md:text-sm font-black uppercase tracking-[0.2em] overflow-hidden transition-all shadow-lg w-full md:w-auto ${theme === 'dark' ? 'border-white hover:text-black' : 'border-black hover:text-white'}`}>
            <span className="relative z-10">Let's Talk</span>
            <div className={`absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ${theme === 'dark' ? 'bg-white' : 'bg-black'}`}></div>
        </button>
      </div>
    </div>
  );
};

export default App;
