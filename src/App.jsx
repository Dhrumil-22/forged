import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import CustomCursor from './components/CustomCursor';
import MouseTrail from './components/MouseTrail';

const App = () => {
  const containerRef = useRef(null);
  const textRefs = useRef([]);
  const spiralRef = useRef(null);
  const orbsRef = useRef([]);
  const hexagonRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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

      // Continuous rotation and pulse for the spiral
      gsap.to(spiralRef.current, {
        rotate: 360,
        duration: 60,
        repeat: -1,
        ease: "none"
      });

      gsap.to(spiralRef.current, {
        scale: 1.05,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // Mouse Reactive Background Logic
      const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        const xPos = (clientX / window.innerWidth) - 0.5;
        const yPos = (clientY / window.innerHeight) - 0.5;

        orbsRef.current.forEach((orb, i) => {
          if (!orb) return;
          const factor = (i + 1) * 60;
          gsap.to(orb, {
            x: xPos * factor,
            y: yPos * factor,
            duration: 2,
            ease: "power2.out"
          });
        });

        if (hexagonRef.current) {
          gsap.to(hexagonRef.current, {
            x: xPos * 50,
            y: yPos * 50,
            duration: 1.5,
            ease: "power1.out"
          });
        }
      };

      window.addEventListener('mousemove', handleMouseMove);

      // Random ambient floating
      orbsRef.current.forEach((orb, i) => {
        if (!orb) return;
        gsap.to(orb, {
          x: "+=random(-80, 80)",
          y: "+=random(-80, 80)",
          duration: "random(10, 15)",
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
      });

      return () => window.removeEventListener('mousemove', handleMouseMove);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const addToRefs = (el) => {
    if (el && !textRefs.current.includes(el)) {
      textRefs.current.push(el);
    }
  };

  const addToOrbs = (el) => {
    if (el && !orbsRef.current.includes(el)) {
      orbsRef.current.push(el);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full h-screen bg-[#000000] text-white overflow-hidden font-sans selection:bg-purple-500/30 sm:cursor-none flex flex-col">
      <div className="hidden sm:block">
        <CustomCursor />
        <MouseTrail />
      </div>
      
      {/* Background Glowing Blobs */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div ref={addToOrbs} className="glow-orb w-[400px] h-[400px] md:w-[900px] md:h-[900px] bg-purple-600 top-[-100px] left-[-100px] opacity-[0.2]" />
        <div ref={addToOrbs} className="glow-orb w-[300px] h-[300px] md:w-[700px] md:h-[700px] bg-blue-700 bottom-[-50px] right-[5%] opacity-[0.1]" />
      </div>

      {/* Top Right Hexagonal Mesh Pattern */}
      <div ref={hexagonRef} className="absolute top-0 right-0 z-0 opacity-10 pointer-events-none translate-x-[15%] translate-y-[-15%]">
        <svg width="400" height="400" className="md:w-[600px] md:h-[600px]" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
          {[...Array(12)].map((_, i) => (
            <path key={i} d={`M${300 + i*25} 0 L600 ${300 - i*25} L600 ${300 + i*25} L${300 + i*25} 600 L0 ${300 + i*25} L0 ${300 - i*25} Z`} stroke="white" strokeWidth="1.2" opacity={0.05 + i*0.03} />
          ))}
        </svg>
      </div>

      {/* Purple Spiral Graphic */}
      <div ref={spiralRef} className="absolute right-[-100px] md:right-[-150px] top-[150px] md:top-[100px] z-0 pointer-events-none filter drop-shadow-[0_0_30px_rgba(123,57,252,0.4)]">
        <svg width="400" height="400" className="md:w-[800px] md:h-[800px]" viewBox="0 0 800 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="enhancedSpiral" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7b39fc" />
              <stop offset="100%" stopColor="#ff00ff" />
            </linearGradient>
          </defs>
          {[...Array(3)].map((_, j) => (
            <g key={j} transform={`rotate(${j * 120} 400 400)`}>
              {[...Array(20)].map((_, i) => (
                <ellipse key={i} cx="400" cy="400" rx={100 + i*6} ry={50 + i*3} stroke="url(#enhancedSpiral)" strokeWidth="0.8" opacity={0.12 + i*0.005} transform={`rotate(${i * 12} 400 400)`} />
              ))}
            </g>
          ))}
        </svg>
      </div>

      {/* Navbar */}
      <nav className="absolute top-0 left-0 w-full z-50 px-6 md:px-[120px] py-6 md:py-10 flex items-center justify-between">
        <div className="flex items-center">
          <img src="/logo.png" alt="Forged Logo" className="h-[50px] md:h-[100px] w-auto" style={{ filter: 'brightness(0) invert(1)' }} />
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10 text-[20px] font-light tracking-wide text-white/95">
          {["About", "AI", "Services", "Projects", "Contact"].map((link) => (
            <a key={link} href="#" className="hover:text-purple-400 transition-colors duration-300 relative group">
              {link}
              <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-purple-500 transition-all group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white z-[60]">
          {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </nav>

      {/* Mobile Sidebar Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-black/95 z-[55] flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {["About", "AI", "Services", "Projects", "Contact"].map((link) => (
              <a key={link} href="#" onClick={() => setIsMenuOpen(false)} className="text-3xl font-bold hover:text-purple-500 transition-colors uppercase tracking-widest">
                {link}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area - Center aligned in both axes */}
      <main className="flex-grow flex flex-col items-center justify-center text-center px-6 select-none z-10">
        <div className="flex flex-col gap-1 md:gap-3">
          <div className="overflow-hidden">
            <h1 ref={addToRefs} className="font-serif italic text-[32px] sm:text-[44px] md:text-[58px] text-white tracking-tight">
              We Forge
            </h1>
          </div>
          
          <div className="overflow-hidden">
            <h2 ref={addToRefs} className="font-techno text-[42px] sm:text-[64px] md:text-[105px] font-black tracking-[-0.05em] leading-[1] uppercase">
              SYSTEM THAT
            </h2>
          </div>

          <div className="overflow-hidden py-2">
            <h3 ref={addToRefs} className="font-serif text-[42px] sm:text-[64px] md:text-[105px] font-medium italic tracking-tight leading-[1]" style={{ WebkitTextStroke: '1px white', color: 'transparent' }}>
              ACHIEVE THE
            </h3>
          </div>
          
          <div className="overflow-hidden pt-2">
            <h4 ref={addToRefs} className="font-inter text-[48px] sm:text-[74px] md:text-[125px] font-black italic tracking-[-0.03em] leading-[1] text-[#7b39fc]">
              IMPOSSIBLE.
            </h4>
          </div>
        </div>
      </main>

      {/* Interactive Bottom UI */}
      <div className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-20 flex flex-col items-end gap-4 md:gap-6 w-[calc(100%-48px)] md:w-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center group cursor-pointer"
        >
            <div className="w-[32px] h-[32px] md:w-[36px] md:h-[36px] rounded-full border border-white/20 flex items-center justify-center text-[10px] md:text-[12px] font-bold mr-2 md:mr-3 group-hover:border-white transition-all bg-black/40 backdrop-blur-sm">X</div>
            <button className="bg-gradient-to-r from-[#7b39fc] to-[#ff00ff] px-4 py-2 md:px-6 md:py-2.5 rounded-full text-[10px] md:text-[11px] font-black uppercase tracking-[0.1em] md:tracking-[0.2em] shadow-[0_0_30px_rgba(123,57,252,0.5)] active:scale-95 whitespace-nowrap">
                Check our creative service
            </button>
        </motion.div>
        <button className="group relative border-[2px] border-white px-8 py-3 md:px-10 md:py-3.5 rounded-full text-[16px] md:text-[18px] font-black uppercase tracking-[0.2em] overflow-hidden transition-all hover:text-black shadow-lg w-full md:w-auto">
            <span className="relative z-10">Let's Talk</span>
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        </button>
      </div>
    </div>
  );
};

export default App;
