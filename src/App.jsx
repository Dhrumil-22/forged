import React from 'react';
import { motion } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import KineticTypography from './components/KineticTypography';

const App = () => {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const spiralVariants = {
    animate: {
      rotate: 360,
      transition: {
        duration: 50,
        repeat: Infinity,
        ease: "linear",
      },
    },
  };

  return (
    <div className="relative w-full min-h-screen bg-[#000000] text-white overflow-hidden font-sans selection:bg-purple-500/30 cursor-none">
      <CustomCursor />
      
      {/* Top Right Hexagonal Mesh Pattern */}
      <motion.div 
        className="absolute top-0 right-0 z-0 opacity-20 pointer-events-none translate-x-[15%] translate-y-[-15%]"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 0.15, scale: 1 }}
        transition={{ duration: 2, delay: 0.5 }}
      >
        <svg width="600" height="600" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
          {[...Array(12)].map((_, i) => (
            <path 
              key={i}
              d={`M${300 + i*25} 0 L600 ${300 - i*25} L600 ${300 + i*25} L${300 + i*25} 600 L0 ${300 + i*25} L0 ${300 - i*25} Z`} 
              stroke="white" 
              strokeWidth="1.2" 
              opacity={0.05 + i*0.03}
            />
          ))}
        </svg>
      </motion.div>

      {/* Purple Spiral Graphic on the Right */}
      <motion.div 
        className="absolute right-[-150px] top-[100px] z-0 pointer-events-none"
        animate="animate"
        variants={spiralVariants}
      >
        <svg width="800" height="800" viewBox="0 0 800 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="purpleGradAnim" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7b39fc" />
              <stop offset="100%" stopColor="#ff00ff" />
            </linearGradient>
          </defs>
          {[...Array(3)].map((_, j) => (
            <g key={j} transform={`rotate(${j * 120} 400 400)`}>
              {[...Array(25)].map((_, i) => (
                <ellipse 
                  key={i}
                  cx="400" 
                  cy="400" 
                  rx={120 + i*7} 
                  ry={60 + i*3.5} 
                  stroke="url(#purpleGradAnim)" 
                  strokeWidth="0.6" 
                  opacity={0.1 + i*0.005}
                  transform={`rotate(${i * 12} 400 400)`}
                />
              ))}
            </g>
          ))}
        </svg>
      </motion.div>

      {/* Navbar */}
      <motion.nav 
        className="relative z-10 w-full px-8 md:px-[120px] py-10 flex items-center justify-between"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Logo - Large & High Fidelity */}
        <motion.div 
          className="flex items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <img 
            src="/logo.png" 
            alt="Forged Logo" 
            className="h-[85px] md:h-[100px] w-auto transition-all" 
            style={{ filter: 'brightness(0) invert(1)' }} 
          />
        </motion.div>

        {/* Links - Clean (No lines) */}
        <div className="hidden md:flex items-center gap-10 text-[20px] font-light tracking-wide text-white/95">
          {["About", "AI", "Services", "Projects", "Contact"].map((link, i) => (
            <motion.a 
              key={link} 
              href="#" 
              className="hover:text-purple-400 transition-colors duration-300 relative group"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 + i*0.1 }}
            >
              {link}
              <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-purple-500 transition-all group-hover:w-full"></span>
            </motion.a>
          ))}
        </div>
      </motion.nav>

      {/* Hero Content */}
      <motion.main 
        className="relative z-10 flex flex-col items-center justify-center text-center mt-[40px] px-4 select-none"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="flex flex-col gap-2 md:gap-4">
          <motion.h1 
            className="font-serif italic text-[44px] md:text-[58px] text-white tracking-tight"
            variants={itemVariants}
          >
            We Forge
          </motion.h1>
          
          {/* Kinetic Typography Component */}
          <motion.div variants={itemVariants}>
            <KineticTypography />
          </motion.div>

          <motion.h3 
            className="font-serif text-[54px] md:text-[92px] leading-none tracking-tight italic font-medium py-1"
            style={{ WebkitTextStroke: '1.5px white', color: 'transparent' }}
            variants={itemVariants}
          >
            ACHIEVE THE
          </motion.h3>
          
          <motion.h4 
            className="font-inter text-[64px] md:text-[110px] leading-none tracking-[-0.05em] font-black italic pt-4 text-[#7b39fc]"
            variants={itemVariants}
          >
            IMPOSSIBLE.
          </motion.h4>
        </div>
      </motion.main>

      {/* Bottom Right UI Elements - Smaller & Elegant */}
      <div className="fixed bottom-10 right-10 z-20 flex flex-col items-end gap-6">
        <motion.div 
          className="flex items-center group cursor-pointer"
          initial={{ x: 30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
            <div className="w-[36px] h-[36px] rounded-full border border-white/20 flex items-center justify-center text-[12px] font-bold mr-3 group-hover:border-white transition-all bg-black/40 backdrop-blur-sm">X</div>
            <button className="bg-gradient-to-r from-[#7b39fc] to-[#ff00ff] px-6 py-2.5 rounded-full text-[11px] font-black uppercase tracking-[0.2em] shadow-xl hover:scale-105 transition-transform active:scale-95">
                Check our creative service
            </button>
        </motion.div>
        
        <motion.button 
          className="group relative border-[2px] border-white px-10 py-3.5 rounded-full text-[18px] font-black uppercase tracking-[0.2em] overflow-hidden transition-all hover:text-black shadow-lg"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
            <span className="relative z-10">Let's Talk</span>
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        </motion.button>
      </div>

    </div>
  );
};

export default App;
