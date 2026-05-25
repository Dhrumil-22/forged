import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.body.style.backgroundColor = theme === 'dark' ? '#000000' : '#ffffff';
    document.body.style.color = theme === 'dark' ? '#ffffff' : '#111111';
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  return (
    <div className={`relative w-full h-screen overflow-hidden font-sans selection:bg-red-600/30 flex flex-col transition-colors duration-500 ${theme === 'dark' ? 'bg-black text-white' : 'bg-white text-black'}`}>
      
      {/* Navbar */}
      <nav className="absolute top-0 left-0 w-full z-50 px-6 md:px-8 py-6 md:py-10 flex items-center justify-between">
        <div className="flex items-center">
          <img 
            src="/logo.png" 
            alt="Forged Logo" 
            className="h-[60px] md:h-[80px] w-auto transition-all" 
            style={{ filter: theme === 'dark' ? 'brightness(0) invert(1)' : 'brightness(1) invert(0)' }} 
          />
        </div>

        <div className="hidden md:flex items-center gap-10 text-[20px] font-light tracking-wide opacity-95">
          {["About", "AI", "Services", "Projects", "Contact"].map((link) => (
            <a key={link} href="#" className="hover:text-red-600 transition-colors duration-300 relative group">
              {link}
              <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-red-600 transition-all group-hover:w-full"></span>
            </a>
          ))}
          <button onClick={toggleTheme} className="ml-4 p-2 rounded-sm border border-transparent hover:border-red-600/30 hover:bg-red-600/10 transition-all">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        <div className="flex items-center gap-4 md:hidden">
          <button onClick={toggleTheme} className="p-2">
            {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
          </button>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="z-[60]">
            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`fixed inset-0 z-[55] flex flex-col items-center justify-center gap-8 md:hidden ${theme === 'dark' ? 'bg-black' : 'bg-white'}`}
          >
            {["About", "AI", "Services", "Projects", "Contact"].map((link) => (
              <a key={link} href="#" onClick={() => setIsMenuOpen(false)} className="text-3xl font-bold hover:text-red-600 transition-colors uppercase tracking-widest">
                {link}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area - Static */}
      <main className="flex-grow flex flex-col items-center justify-center text-center px-6 select-none z-10">
        <div className="flex flex-col gap-2 md:gap-3">
          <h1 className="font-serif italic text-[32px] sm:text-[44px] md:text-[58px] tracking-tight">
            We Forge
          </h1>
          
          <h2 className="font-techno text-[42px] sm:text-[64px] md:text-[105px] font-black tracking-[-0.05em] leading-[1] uppercase">
            SYSTEM THAT
          </h2>

          <h3 className="font-serif text-[42px] sm:text-[64px] md:text-[105px] font-medium italic tracking-tight leading-[1] text-transparent" style={{ WebkitTextStroke: theme === 'dark' ? '1.5px white' : '1.5px black' }}>
            ACHIEVE THE
          </h3>
          
          <h4 className="font-inter text-[48px] sm:text-[74px] md:text-[125px] font-black italic tracking-[-0.03em] leading-[1] text-red-600">
            IMPOSSIBLE.
          </h4>
        </div>
      </main>

      {/* Interactive Bottom UI - Static */}
      <div className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-20 flex flex-col items-end gap-4 md:gap-6 w-[calc(100%-48px)] md:w-auto">
        <div className="flex items-center group cursor-pointer">
            <div className={`w-[32px] h-[32px] md:w-[36px] md:h-[36px] rounded-full border border-current flex items-center justify-center text-[10px] md:text-[12px] font-bold mr-2 md:mr-3 group-hover:border-red-600 transition-all bg-opacity-40 backdrop-blur-sm ${theme === 'dark' ? 'bg-black' : 'bg-white'}`}>X</div>
            <button className="bg-gradient-to-r from-red-600 to-red-900 px-4 py-2 md:px-6 md:py-2.5 rounded-full text-[10px] md:text-[11px] font-black uppercase tracking-[0.1em] md:tracking-[0.2em] shadow-lg whitespace-nowrap text-white">
                Check our creative service
            </button>
        </div>
        <button className={`group relative border-[2px] px-8 py-3 md:px-10 md:py-3.5 rounded-full text-[16px] md:text-[18px] font-black uppercase tracking-[0.2em] overflow-hidden transition-all shadow-lg w-full md:w-auto ${theme === 'dark' ? 'border-white hover:text-black' : 'border-black hover:text-white'}`}>
            <span className="relative z-10">Let's Talk</span>
            <div className={`absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ${theme === 'dark' ? 'bg-white' : 'bg-black'}`}></div>
        </button>
      </div>
    </div>
  );
};

export default App;
