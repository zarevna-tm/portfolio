import { useEffect, useRef } from 'react';
import Media from './Media.jsx';
import ArrowButton from './ArrowButton.jsx';
import Compare from './Compare.jsx';

// Просмотр работы на весь экран. У работы с фото с натуры вместо картинки — шторка «фото / картина».
export default function Lightbox({ items, index, onChange, onClose, className = '' }) {
  const ref = useRef(null);
  const startX = useRef(null);
  const item = items[index];
  const go = (i) => onChange(Math.min(items.length - 1, Math.max(0, i)));

  useEffect(() => {
    ref.current.showModal();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') go(index - 1);
      if (e.key === 'ArrowRight') go(index + 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <dialog
      ref={ref}
      className={`lightbox ${className}`}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && ref.current.close()}
    >
      <button type="button" className="lightbox__close" onClick={() => ref.current.close()} aria-label="Закрыть">
        ×
      </button>
      <ArrowButton direction="prev" className="lightbox__arrow" disabled={index === 0} onClick={() => go(index - 1)} />
      <figure
        className="lightbox__figure"
        key={index}
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          if (item.refs) return;
          const dx = e.clientX - startX.current;
          if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
        }}
      >
        <div className="lightbox__media">
          {item.refs ? (
            <Compare art={item} photo={item.refs[0]} title={item.title} />
          ) : (
            <Media item={item} alt={item.title} className="lightbox__img" />
          )}
        </div>
        <figcaption className="lightbox__caption">
          <span className="lightbox__num">
            {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
          {item.title}
        </figcaption>
      </figure>
      <ArrowButton
        direction="next"
        className="lightbox__arrow"
        disabled={index === items.length - 1}
        onClick={() => go(index + 1)}
      />
    </dialog>
  );
}
