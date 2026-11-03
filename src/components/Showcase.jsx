import { useRef, useState } from 'react';
import Media from './Media.jsx';
import ArrowButton from './ArrowButton.jsx';
import { showcase } from '../data.js';

export default function Showcase() {
  const [active, setActive] = useState(0);
  const trackRef = useRef(null);

  const goTo = (i) => {
    const track = trackRef.current;
    track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
  };

  // Активный слайд определяется по прокрутке: так он совпадает и при нажатии стрелок, и при свайпе
  const onScroll = (e) => {
    const track = e.currentTarget;
    setActive(Math.round(track.scrollLeft / track.clientWidth));
  };

  return (
    <section className="showcase container">
      <div className="showcase__frame">
        <ArrowButton direction="prev" className="showcase__arrow" disabled={active === 0} onClick={() => goTo(active - 1)} />
        <div className="showcase__track" ref={trackRef} onScroll={onScroll}>
          {showcase.map((slide) => (
            <article key={slide.title} className="card showcase__slide">
              <Media item={slide.photo} alt={slide.title} className="showcase__photo" />
              <div className="card__content showcase__content">
                <h2 className="title">{slide.title}</h2>
                <p className="text-l">{slide.text}</p>
              </div>
            </article>
          ))}
        </div>
        <ArrowButton
          direction="next"
          className="showcase__arrow"
          disabled={active === showcase.length - 1}
          onClick={() => goTo(active + 1)}
        />
      </div>
      <div className="dots">
        {showcase.map((slide, i) => (
          <button
            key={slide.title}
            type="button"
            className={`dots__dot ${i === active ? 'dots__dot--active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={slide.title}
          />
        ))}
      </div>
    </section>
  );
}
