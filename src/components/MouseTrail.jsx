import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MouseTrail = () => {
  const [trail, setTrail] = useState([]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const newPoint = {
        x: e.clientX,
        y: e.clientY,
        id: Date.now() + Math.random(),
      };
      
      setTrail((prev) => [...prev.slice(-15), newPoint]);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9998]">
      <AnimatePresence>
        {trail.map((point, i) => (
          <motion.div
            key={point.id}
            initial={{ opacity: 0.5, scale: 1 }}
            animate={{ opacity: 0, scale: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute rounded-full bg-purple-500/30 blur-[2px]"
            style={{
              left: point.x,
              top: point.y,
              width: 10 - i * 0.5,
              height: 10 - i * 0.5,
              translateX: '-50%',
              translateY: '-50%',
              boxShadow: '0 0 15px rgba(123, 57, 252, 0.4)',
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default MouseTrail;
