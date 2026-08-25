import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const onMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    const onOver = (e) => {
      if (e.target.closest('a, button, .btn, .tilt-card')) setHovering(true);
    };
    const onOut = () => setHovering(false);
    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
    };
  }, []);

  return (
    <>
      <div
        id="cursor-glow"
        style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
      />
      <div
        id="cursor"
        className={hovering ? 'hovering' : ''}
        style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
      />
    </>
  );
}
