import { useEffect, useState } from 'react';

/** Typewriter effect with a blinking caret, mirroring the original behavior. */
export default function TypingText({ phrases, typingSpeed = 100, deletingSpeed = 40, pause = 1200 }) {
  const [display, setDisplay] = useState('');

  useEffect(() => {
    let phraseIndex = 0;
    let letterIndex = 0;
    let forward = true;
    let timer;

    const tick = () => {
      const current = phrases[phraseIndex];
      if (forward) {
        letterIndex++;
        if (letterIndex > current.length) {
          forward = false;
          timer = setTimeout(tick, pause);
          return;
        }
      } else {
        letterIndex--;
        if (letterIndex < 0) {
          forward = true;
          phraseIndex = (phraseIndex + 1) % phrases.length;
        }
      }
      setDisplay(current.slice(0, Math.max(0, letterIndex)));
      timer = setTimeout(tick, forward ? typingSpeed : deletingSpeed);
    };

    timer = setTimeout(tick, typingSpeed);
    return () => clearTimeout(timer);
  }, [phrases, typingSpeed, deletingSpeed, pause]);

  return (
    <span>
      {display}
      <span className="typing-cursor" />
    </span>
  );
}
