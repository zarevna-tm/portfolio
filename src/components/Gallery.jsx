import { useEffect, useRef, useState } from 'react';
import Media from './Media.jsx';
import ArrowButton from './ArrowButton.jsx';
import { categories, sections } from '../data.js';

const pad = (n) => String(n).padStart(2, '0');

export default function Gallery() {
  const [categoryIndex, setCategoryIndex] = useState(0);
  const [index, setIndex] = useState(0);
  const stripRef = useRef(null);

  const category = categories[categoryIndex];
  const items = [{ ...category.cover, title: category.title, text: category.intro }, ...category.works];
  const item = items[index];

  useEffect(() => {
    const strip = stripRef.current;
    const thumb = strip?.children[index];
    if (!thumb) return;
    // scrollIntoView прокручивает и страницу по вертикали, поэтому прокрутка только ленты
    const left = thumb.offsetLeft;
    const right = left + thumb.offsetWidth;
    if (left < strip.scrollLeft) strip.scrollTo({ left, behavior: 'smooth' });
    else if (right > strip.scrollLeft + strip.clientWidth) {
      strip.scrollTo({ left: right - strip.clientWidth, behavior: 'smooth' });
    }
  }, [index, categoryIndex]);

  const selectCategory = (i) => {
    setCategoryIndex(i);
    setIndex(0);
  };

  return (
    <section id={sections.works.id} className="gallery">
      <div className="container">
        <div className="tabs" role="tablist">
          {categories.map((c, i) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={i === categoryIndex}
              className={`tab ${i === categoryIndex ? 'tab--active' : ''}`}
              onClick={() => selectCategory(i)}
            >
              {c.title}
            </button>
          ))}
        </div>

        <div className="viewer">
          <div className="viewer__info">
            <div className="viewer__head">
              <span className="counter">
                {pad(index)} <span className="counter__total">/ {pad(category.works.length)}</span>
              </span>
              <h2 className="title">{item.title}</h2>
            </div>
            <p className="text-m">{item.text}</p>
            {item.refs && (
              <div className="refs">
                <div className="refs__box">
                  {item.refs.map((ref, i) => (
                    <Media key={i} item={ref} alt="" className={`refs__card refs__card--${i}`} />
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="viewer__image" key={`${category.id}-${index}`}>
            <Media item={item} alt={item.title} className={item.cutout ? 'media--cutout' : ''} />
          </div>
        </div>
      </div>

      <div className="strip-wrap container">
        <ArrowButton direction="prev" className="strip-wrap__arrow" disabled={index === 0} onClick={() => setIndex(index - 1)} />
        <div className="strip" ref={stripRef}>
          {items.map((it, i) => (
            <button
              key={i}
              type="button"
              className={`thumb ${i === index ? 'thumb--active' : ''}`}
              onClick={() => setIndex(i)}
              aria-label={it.title}
              aria-current={i === index}
            >
              <span className="thumb__num">{pad(i)}</span>
              <Media item={it} alt="" className={`thumb__img ${it.cutout ? 'media--cutout' : ''}`} />
            </button>
          ))}
        </div>
        <ArrowButton
          direction="next"
          className="strip-wrap__arrow"
          disabled={index === items.length - 1}
          onClick={() => setIndex(index + 1)}
        />
      </div>
    </section>
  );
}
