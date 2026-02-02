import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Music, VolumeX, MailOpen } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CLIENT_DATA } from './data/config';
import FloatingHearts from './components/FloatingHearts';
import ProposalCard from './components/ProposalCard';

function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const handleAccept = () => {
    setAccepted(true);
    confetti({ particleCount: 200, spread: 80, origin: { y: 0.6 } });
    if (!isPlaying) toggleAudio();
  };

  const toggleAudio = () => {
    if (audioRef.current) {
      isPlaying ? audioRef.current.pause() : audioRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  if (!hasStarted) {
    return (
      <div className="min-h-screen bg-[#fff1f2] flex flex-col items-center justify-center p-4">
        <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="text-center">
          <motion.button 
            onClick={() => { setHasStarted(true); setTimeout(() => toggleAudio(), 300); }}
            className="group relative bg-white p-12 rounded-[3rem] shadow-2xl border-b-8 border-rose-200"
          >
            <MailOpen size={80} className="text-rose-500 mb-4 mx-auto group-hover:scale-110 transition-transform" />
            <h2 className="text-2xl font-bold text-gray-800">You have a letter from {CLIENT_DATA.senderName}</h2>
            <p className="text-rose-400 mt-2 font-medium italic italic">Click to open</p>
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 overflow-hidden relative">
      <audio ref={audioRef} loop src={CLIENT_DATA.musicUrl} />
      <FloatingHearts />
      
      <button onClick={toggleAudio} className="fixed top-6 right-6 z-50 p-3 bg-white/80 backdrop-blur-md rounded-full shadow-lg border border-rose-100">
        {isPlaying ? <Music className="animate-spin-slow text-rose-500" /> : <VolumeX className="text-gray-400" />}
      </button>

      <AnimatePresence mode="wait">
        {!accepted ? (
          <ProposalCard key="proposal" data={CLIENT_DATA} onAccept={handleAccept} />
        ) : (
          <motion.div key="success" initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} className="z-10 text-center">
             <div className="bg-white p-4 pb-12 shadow-2xl rotate-3 border-8 border-white rounded-sm mb-6 max-w-xs mx-auto">
                <img src={CLIENT_DATA.bgImage} alt="Us" className="w-full h-64 object-cover mb-4 grayscale-[0.2]" />
                <p className="font-romantic text-3xl text-rose-600 leading-none tracking-tighter">Forever & Always ❤️</p>
             </div>
             <h1 className="text-4xl font-romantic text-rose-700 drop-shadow-md">{CLIENT_DATA.finalMessage}</h1>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;