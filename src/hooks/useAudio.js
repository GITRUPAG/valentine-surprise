import { useState, useEffect } from "react";

export const useAudio = (url) => {
  const [audio] = useState(new Audio());
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    // Manually setting the source and type to force the browser to try playing it as audio
    const source = document.createElement('source');
    source.src = url;
    source.type = 'audio/mpeg'; // This forces the browser to treat .mpeg as audio
    
    audio.appendChild(source);
    audio.load(); // Reload the audio element with the new source settings
    audio.loop = true;

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, [url, audio]);

  const toggle = () => {
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play()
        .then(() => setPlaying(true))
        .catch(err => console.error("Playback failed:", err));
    }
  };

  return [playing, toggle];
};