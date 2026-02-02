import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Countdown from './Countdown';

const ProposalCard = ({ data, onAccept }) => {
  const [noPos, setNoPos] = useState(null);

  const moveNo = () => {
    const x = Math.random() * (window.innerWidth - 120);
    const y = Math.random() * (window.innerHeight - 60);
    setNoPos({ x, y });
  };

  return (
    <motion.div 
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass-card p-8 rounded-[2.5rem] text-center max-w-md w-full z-10 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-rose-400 to-pink-500" />
      
      <h1 className="text-4xl font-romantic text-rose-600 mb-2 italic mt-4">For {data.partnerName},</h1>
      <Countdown targetDate={data.targetDate} />

      <div className="my-8 space-y-4">
        {data.memories.map((m, i) => (
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.3 }}
            key={i} 
            className="flex items-center gap-4 text-left bg-white/30 p-3 rounded-2xl border border-white/20"
          >
            <div className="h-2 w-2 rounded-full bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.8)]" />
            <p className="text-sm text-gray-700 font-medium italic">{m.text}</p>
          </motion.div>
        ))}
      </div>

      <p className="text-xl font-bold text-gray-800 mb-10 px-4 leading-relaxed">
        {data.question}
      </p>
      
      <div className="flex flex-col sm:flex-row justify-center items-center gap-6 h-24">
        <motion.button 
          whileHover={{ scale: 1.1, boxShadow: "0 20px 25px -5px rgb(244 63 94 / 0.3)" }}
          whileTap={{ scale: 0.9 }}
          onClick={onAccept} 
          className="px-12 py-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-black rounded-full shadow-xl transition-all"
        >
          YES, ALWAYS!
        </motion.button>

        <motion.button
          onMouseEnter={moveNo}
          style={noPos ? { position: 'fixed', left: noPos.x, top: noPos.y } : {}}
          className="text-gray-400 font-semibold text-sm hover:text-gray-600 transition-none underline decoration-rose-200 underline-offset-4"
        >
          No, sorry
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProposalCard;