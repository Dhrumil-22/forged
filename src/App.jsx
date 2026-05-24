import React from 'react';
import { motion } from 'framer-motion';

const App = () => {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const logoBackgroundVariants = {
    hidden: { x: -100, opacity: 0 },
    visible: {
      x: 0,
      opacity: 0.25,
      transition: { duration: 1.5, ease: "easeOut" },
    },
    animate: {
      y: [0, -15, 0],
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const spiralVariants = {
    animate: {
      rotate: 360,
      transition: {
        duration: 40,
        repeat: Infinity,
        ease: "linear",
      },
    },
  };

  return (
    <div className="relative w-full min-h-screen bg-[#000000] text-white overflow-hidden font-sans selection:bg-purple-500/30">
      
      {/* Background Logo Images (Left Side) - Animated Floating Effect */}
      <motion.div 
        className="absolute left-[-100px] top-[150px] z-0 pointer-events-none select-none"
        initial="hidden"
        animate="visible"
        variants={logoBackgroundVariants}
      >
        <motion.div 
          className="relative flex flex-col gap-[150px]"
          animate="animate"
          variants={logoBackgroundVariants}
        >
          {/* Top Large Background Logo */}
          <div className="relative transform scale-[1.6] origin-left">
            <img 
              src="/logo.png" 
              alt="" 
              className="w-[420px] h-auto" 
              style={{ filter: 'invert(1) brightness(0.4) drop-shadow(0 0 20px rgba(123, 57, 252, 0.1))' }}
            />
            <div className="absolute inset-0 border-l-[8px] border-purple-500/10 rounded-l-[40px] blur-[4px]"></div>
          </div>
          
          {/* Bottom Large Background Logo */}
          <div className="relative transform scale-[2] origin-left ml-[-100px] opacity-60">
            <img 
              src="/logo.png" 
              alt="" 
              className="w-[480px] h-auto" 
              style={{ filter: 'invert(1) brightness(0.2)' }}
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Top Right Hexagonal Mesh Pattern - Fading In */}
      <motion.div 
        className="absolute top-0 right-0 z-0 opacity-20 pointer-events-none translate-x-[15%] translate-y-[-15%]"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 0.2, scale: 1 }}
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

      {/* Purple Spiral Graphic on the Right - Constant Rotation */}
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
        className="relative z-10 w-full px-8 md:px-[120px] py-12 flex items-center justify-between"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Logo */}
        <div className="flex items-center">
          <img 
            src="/logo.png" 
            alt="Forged Logo" 
            className="h-[55px] w-auto" 
            style={{ filter: 'brightness(0) invert(1)' }} 
          />
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-10 text-[22px] font-light tracking-wide text-white/95">
          {["About", "AI", "Services", "Projects", "Contact"].map((link, i) => (
            <motion.a 
              key={link} 
              href="#" 
              className="hover:text-purple-400 transition-colors duration-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 + i*0.1 }}
            >
              {link}
            </motion.a>
          ))}
        </div>
      </motion.nav>

      {/* Hero Content */}
      <motion.main 
        className="relative z-10 flex flex-col items-center justify-center text-center mt-[20px] px-4 select-none"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="flex flex-col gap-0">
          <motion.h1 
            className="font-serif italic text-[48px] md:text-[64px] text-white tracking-tight mb-2"
            variants={itemVariants}
          >
            We Forge
          </motion.h1>
          <motion.h2 
            className="font-techno text-[60px] md:text-[110px] leading-none tracking-[-0.08em] font-black uppercase mb-4"
            variants={itemVariants}
          >
            SYSTEM THAT
          </motion.h2>
          <motion.h3 
            className="font-serif text-[60px] md:text-[110px] leading-none tracking-tight italic font-medium py-1"
            style={{ WebkitTextStroke: '1.5px white', color: 'transparent' }}
            variants={itemVariants}
          >
            ACHIEVE THE
          </motion.h3>
          <motion.h4 
            className="font-inter text-[70px] md:text-[130px] leading-none tracking-[-0.05em] font-black bg-gradient-to-r from-[#7b39fc] via-[#d439fc] to-[#ff00ff] bg-clip-text text-transparent italic pt-6"
            variants={itemVariants}
            animate={{
              scale: [1, 1.02, 1],
              transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
            }}
          >
            IMPOSSIBLE.
          </motion.h4>
        </div>
      </motion.main>

      {/* Bottom Right UI Elements */}
      <div className="fixed bottom-12 right-12 z-20 flex flex-col items-end gap-10">
        <motion.div 
          className="flex items-center group cursor-pointer"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
            <div className="w-[50px] h-[50px] rounded-full border-2 border-white/20 flex items-center justify-center text-[16px] font-bold mr-4 group-hover:border-white transition-all">X</div>
            <button className="bg-gradient-to-r from-[#7b39fc] to-[#ff00ff] px-10 py-5 rounded-full text-[14px] font-black uppercase tracking-[0.2em] shadow-2xl hover:scale-105 transition-transform">
                Check our creative service
            </button>
        </motion.div>
        
        <motion.button 
          className="group relative border-[3px] border-white px-20 py-6 rounded-full text-[28px] font-black uppercase tracking-[0.3em] overflow-hidden transition-all hover:text-black shadow-lg"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.7, duration: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
            <span className="relative z-10">Let's Talk</span>
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        </motion.button>
      </div>

    </div>
  );
};

export default App;
