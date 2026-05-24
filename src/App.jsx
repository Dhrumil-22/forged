import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import CustomCursor from './components/CustomCursor';

const App = () => {
  const containerRef = useRef(null);
  const textRefs = useRef([]);
  const spiralRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // Hero Text Reveals
      textRefs.current.forEach((el, index) => {
        if (!el) return;
        
        // Initial setup for the glitch/reveal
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

      // Continuous rotation for the spiral
      gsap.to(spiralRef.current, {
        rotate: 360,
        duration: 50,
        repeat: -1,
        ease: "none"
      });

      // Subtle hover effect for the IMPOSSIBLE text
      const impossibleText = textRefs.current[3];
      if (impossibleText) {
        el_hover(impossibleText);
      }

      function el_hover(el) {
        el.addEventListener("mouseenter", () => {
          gsap.to(el, { scale: 1.05, duration: 0.3, ease: "power2.out" });
        });
        el.addEventListener("mouseleave", () => {
          gsap.to(el, { scale: 1, duration: 0.3, ease: "power2.out" });
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const addToRefs = (el) => {
    if (el && !textRefs.current.includes(el)) {
      textRefs.current.push(el);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full min-h-screen bg-[#000000] text-white overflow-hidden font-sans selection:bg-purple-500/30 cursor-none">
      <CustomCursor />
      
      {/* Background elements */}
      <div className="absolute top-0 right-0 z-0 opacity-10 pointer-events-none translate-x-[15%] translate-y-[-15%]">
        <svg width="600" height="600" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
          {[...Array(12)].map((_, i) => (
            <path key={i} d={`M${300 + i*25} 0 L600 ${300 - i*25} L600 ${300 + i*25} L${300 + i*25} 600 L0 ${300 + i*25} L0 ${300 - i*25} Z`} stroke="white" strokeWidth="1.2" opacity={0.05 + i*0.03} />
          ))}
        </svg>
      </div>

      <div ref={spiralRef} className="absolute right-[-150px] top-[100px] z-0 pointer-events-none">
        <svg width="800" height="800" viewBox="0 0 800 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="purpleGradGsap" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7b39fc" />
              <stop offset="100%" stopColor="#ff00ff" />
            </linearGradient>
          </defs>
          {[...Array(3)].map((_, j) => (
            <g key={j} transform={`rotate(${j * 120} 400 400)`}>
              {[...Array(25)].map((_, i) => (
                <ellipse key={i} cx="400" cy="400" rx={120 + i*7} ry={60 + i*3.5} stroke="url(#purpleGradGsap)" strokeWidth="0.6" opacity={0.12} transform={`rotate(${i * 12} 400 400)`} />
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
        <div className="flex flex-col gap-1 md:gap-3 overflow-hidden">
          <div className="overflow-hidden">
            <h1 ref={addToRefs} className="font-serif italic text-[44px] md:text-[58px] text-white tracking-tight">
              We Forge
            </h1>
          </div>
          
          <div className="overflow-hidden">
            <h2 ref={addToRefs} className="font-techno text-[54px] md:text-[92px] leading-none tracking-[-0.05em] font-black uppercase">
              SYSTEM THAT
            </h2>
          </div>

          <div className="overflow-hidden py-2">
            <h3 ref={addToRefs} className="font-serif text-[54px] md:text-[92px] leading-none tracking-tight italic font-medium" style={{ WebkitTextStroke: '1.5px white', color: 'transparent' }}>
              ACHIEVE THE
            </h3>
          </div>
          
          <div className="overflow-hidden pt-2">
            <h4 ref={addToRefs} className="font-inter text-[64px] md:text-[110px] leading-none tracking-[-0.05em] font-black italic text-[#7b39fc]">
              IMPOSSIBLE.
            </h4>
          </div>
        </div>
      </main>

      <div className="fixed bottom-10 right-10 z-20 flex flex-col items-end gap-6">
        <div className="flex items-center group cursor-pointer">
            <div className="w-[36px] h-[36px] rounded-full border border-white/20 flex items-center justify-center text-[12px] font-bold mr-3 group-hover:border-white transition-all bg-black/40 backdrop-blur-sm">X</div>
            <button className="bg-gradient-to-r from-[#7b39fc] to-[#ff00ff] px-6 py-2.5 rounded-full text-[11px] font-black uppercase tracking-[0.2em] shadow-xl hover:scale-105 transition-transform active:scale-95">
                Check our creative service
            </button>
        </div>
        <button className="group relative border-[2px] border-white px-10 py-3.5 rounded-full text-[18px] font-black uppercase tracking-[0.2em] overflow-hidden transition-all hover:text-black shadow-lg">
            <span className="relative z-10">Let's Talk</span>
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        </button>
      </div>
    </div>
  );
};

export default App;
