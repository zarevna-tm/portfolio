import { useRef, useState } from 'react';
import Media from './Media.jsx';

export default function Compare({ art, photo, title }) {
  const [pos, setPos] = useState(50);
  const ref = useRef(null);

  const move = (e) => {
    const rect = ref.current.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100)));
  };

  return (
    <div
      className="compare"
      ref={ref}
      style={{ '--pos': `${pos}%` }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        move(e);
      }}
      onPointerMove={(e) => e.buttons && move(e)}
    >
      <Media item={art} alt={title} className="compare__art" />
      <Media item={photo} alt="" className="compare__photo" />
      <span className="compare__handle" />
      <span className="compare__label compare__label--photo">Фото</span>
      <span className="compare__label compare__label--art">Картина</span>
    </div>
  );
}
