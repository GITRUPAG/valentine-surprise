import React from 'react';
import { motion } from 'framer-motion';

const FloatingHearts = () => {
  const shapes = ['❤️', '💖', '🌸', '✨', '🌹'];
  const elements = Array.from({ length: 20 });
  
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {elements.map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: '110vh', opacity: 0 }}
          animate={{ 
            y: '-10vh', 
            opacity: [0, 1, 1, 0],
            x: `${Math.random() * 100}vw`,
            rotate: 360
          }}
          transition={{ 
            duration: 7 + Math.random() * 7, 
            repeat: Infinity, 
            delay: Math.random() * 10,
            ease: "linear"
          }}
          className="absolute text-2xl"
        >
          {shapes[i % shapes.length]}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingHearts;