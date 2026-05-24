import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const words = ["SYSTEM THAT", "SOLUTIONS THAT", "AGENTS THAT", "PLATFORMS THAT"];

const KineticTypography = () => {
  const [index, setWordsIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordsIndex((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[80px] md:h-[120px] flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.h2
          key={words[index]}
          initial={{ y: "100%", rotateX: -90, opacity: 0 }}
          animate={{ y: 0, rotateX: 0, opacity: 1 }}
          exit={{ y: "-100%", rotateX: 90, opacity: 0 }}
          transition={{ 
            duration: 0.8, 
            ease: [0.16, 1, 0.3, 1],
            opacity: { duration: 0.4 }
          }}
          className="font-techno text-[54px] md:text-[92px] leading-none tracking-[-0.08em] font-black uppercase text-white absolute italic"
          style={{ transformPerspective: 1000 }}
        >
          {words[index]}
        </motion.h2>
      </AnimatePresence>
    </div>
  );
};

export default KineticTypography;
