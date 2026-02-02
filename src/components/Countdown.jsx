import React, { useState, useEffect } from 'react';

const Countdown = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({ D: 0, H: 0, M: 0, S: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const distance = new Date(targetDate).getTime() - new Date().getTime();
      if (distance < 0) return clearInterval(timer);
      
      setTimeLeft({
        D: Math.floor(distance / (1000 * 60 * 60 * 24)),
        H: Math.floor((distance / (1000 * 60 * 60)) % 24),
        M: Math.floor((distance / 1000 / 60) % 60),
        S: Math.floor((distance / 1000) % 60),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex gap-3 justify-center my-6">
      {Object.entries(timeLeft).map(([label, val]) => (
        <div key={label} className="flex flex-col items-center">
          <div className="text-2xl font-bold text-rose-600 bg-white/50 w-12 h-12 flex items-center justify-center rounded-full shadow-inner border border-rose-100">
            {val}
          </div>
          <span className="text-[10px] uppercase font-bold text-rose-400 mt-1">{label}</span>
        </div>
      ))}
    </div>
  );
};

export default Countdown;