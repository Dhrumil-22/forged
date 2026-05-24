import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import CustomCursor from './components/CustomCursor';

const App = () => {
  const containerRef = useRef(null);
  const textRefs = useRef([]);
  const spiralRef = useRef(null);
  const orbsRef = useRef([]);
  const hexagonRef = useRef(null);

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

        // Move orbs towards/away from mouse
        orbsRef.current.forEach((orb, i) => {
          if (!orb) return;
          const factor = (i + 1) * 30;
          gsap.to(orb, {
            x: xPos * factor,
            y: yPos * factor,
            duration: 2,
            ease: "power2.out"
          });
        });

        // Parallax effect for hexagonal pattern
        if (hexagonRef.current) {
          gsap.to(hexagonRef.current, {
            x: xPos * 40,
            y: yPos * 40,
            duration: 1.5,
            ease: "power1.out"
          });
        }

        // Slight parallax for spiral
        if (spiralRef.current) {
          gsap.to(spiralRef.current, {
            x: xPos * -20,
            y: yPos * -20,
            duration: 2,
            ease: "power2.out"
          });
        }
      };

      window.addEventListener('mousemove', handleMouseMove);

      // Random ambient floating (base movement)
      orbsRef.current.forEach((orb, i) => {
        if (!orb) return;
        gsap.to(orb, {
          x: "+=random(-50, 50)",
          y: "+=random(-50, 50)",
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
    <div ref={containerRef} className="relative w-full min-h-screen bg-[#000000] text-white overflow-hidden font-sans selection:bg-purple-500/30 cursor-none">
      <CustomCursor />
      
      {/* Background Glowing Blobs - Now Mouse Reactive */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div ref={addToOrbs} className="glow-orb w-[700px] h-[700px] bg-purple-600/20 top-[-200px] left-[-100px]" />
        <div ref={addToOrbs} className="glow-orb w-[600px] h-[600px] bg-blue-900/20 bottom-[-100px] right-[15%]" />
        <div ref={addToOrbs} className="glow-orb w-[500px] h-[500px] bg-magenta-900/10 top-[20%] right-[-100px]" />
      </div>

      {/* Top Right Hexagonal Mesh Pattern - With Parallax */}
      <div ref={hexagonRef} className="absolute top-0 right-0 z-0 opacity-10 pointer-events-none translate-x-[15%] translate-y-[-15%]">
        <svg width="600" height="600" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
          {[...Array(12)].map((_, i) => (
            <path key={i} d={`M${300 + i*25} 0 L600 ${300 - i*25} L600 ${300 + i*25} L${300 + i*25} 600 L0 ${300 + i*25} L0 ${300 - i*25} Z`} stroke="white" strokeWidth="1.2" opacity={0.05 + i*0.03} />
          ))}
        </svg>
      </div>

      {/* Purple Spiral Graphic - With Slight Parallax */}
      <div ref={spiralRef} className="absolute right-[-150px] top-[100px] z-0 pointer-events-none filter drop-shadow-[0_0_40px_rgba(123,57,252,0.4)]">
        <svg width="800" height="800" viewBox="0 0 800 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="mouseSpiral" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7b39fc" />
              <stop offset="100%" stopColor="#ff00ff" />
            </linearGradient>
          </defs>
          {[...Array(3)].map((_, j) => (
            <g key={j} transform={`rotate(${j * 120} 400 400)`}>
              {[...Array(25)].map((_, i) => (
                <ellipse key={i} cx="400" cy="400" rx={120 + i*7} ry={60 + i*3.5} stroke="url(#mouseSpiral)" strokeWidth="0.8" opacity={0.15 + i*0.005} transform={`rotate(${i * 12} 400 400)`} />
              ))}
            </g>
          ))}
        </svg>
      </div>

      <nav className="relative z-10 w-full px-8 md:px-[120px] py-10 flex items-center justify-between">
        <div className="flex items-center">
          <img src="/logo.png" alt="Forged Logo" className="h-[85px] md:h-[100px] w-auto" style={{ filter: 'brightness(0) invert(1)' }} />
        </div>
        <div className="hidden md:flex items-center gap-10 text-[20px] font-light tracking-wide text-white/95">
          {["About", "AI", "Services", "Projects", "Contact"].map((link) => (
            <a key={link} href="#" className="hover:text-purple-400 transition-colors duration-300 relative group">
              {link}
              <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-purple-500 transition-all group-hover:w-full"></span>
            </a>
          ))}
        </div>
      </nav>

      <main className="relative z-10 flex flex-col items-center justify-center text-center mt-[40px] px-4 select-none">
        <div className="flex flex-col gap-1 md:gap-3">
          <div className="overflow-hidden">
            <h1 ref={addToRefs} className="font-serif italic text-[44px] md:text-[58px] text-white tracking-tight">
              We Forge
            </h1>
          </div>
          
          <div className="overflow-hidden">
            <h2 ref={addToRefs} className="font-techno text-[64px] md:text-[105px] font-black tracking-[-0.05em] leading-[0.9] uppercase">
              SYSTEM THAT
            </h2>
          </div>

          <div className="overflow-hidden py-2">
            <h3 ref={addToRefs} className="font-serif text-[64px] md:text-[105px] font-medium italic tracking-tight leading-[0.9]" style={{ WebkitTextStroke: '1.5px white', color: 'transparent' }}>
              ACHIEVE THE
            </h3>
          </div>
          
          <div className="overflow-hidden pt-2">
            <h4 ref={addToRefs} className="font-inter text-[74px] md:text-[125px] font-black italic tracking-[-0.03em] leading-[1] text-[#7b39fc]">
              IMPOSSIBLE.
            </h4>
          </div>
        </div>
      </main>

      {/* Bottom Interactive UI */}
      <div className="fixed bottom-10 right-10 z-20 flex flex-col items-end gap-6">
        <div className="flex items-center group cursor-pointer">
            <div className="w-[36px] h-[36px] rounded-full border border-white/20 flex items-center justify-center text-[12px] font-bold mr-3 group-hover:border-white transition-all bg-black/40 backdrop-blur-sm">X</div>
            <button className="bg-gradient-to-r from-[#7b39fc] to-[#ff00ff] px-6 py-2.5 rounded-full text-[11px] font-black uppercase tracking-[0.2em] shadow-[0_0_30px_rgba(123,57,252,0.4)] hover:scale-105 transition-transform active:scale-95">
                Check our creative service
            </button>
        </div>
        <button className="group relative border-[2px] border-white px-10 py-3.5 rounded-full text-[20px] font-black uppercase tracking-[0.2em] overflow-hidden transition-all hover:text-black shadow-lg">
            <span className="relative z-10">Let's Talk</span>
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        </button>
      </div>
    </div>
  );
};

export default App;
