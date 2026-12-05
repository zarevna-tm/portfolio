import { useRef, useState } from 'react';
import Media from '../../components/Media.jsx';
import Lightbox from '../../components/Lightbox.jsx';
import plural from '../plural.js';
import { categories, hero, newWorks, showcase, socials } from '../../data.js';
import { useFonts } from '../../designs.js';
import './journal.css';

const FONTS =
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500&family=Manrope:wght@400;500;600&family=Caveat&display=swap&subset=cyrillic';

const pad = (n) => String(n).padStart(2, '0');

export default function Journal() {
  useFonts(FONTS);
  const [viewer, setViewer] = useState(null);
  const [exhibition, designer] = showcase;

  return (
    <div className="jr">
      <header className="jr-top" id="top">
        <a href="#top" className="jr-top__name">
          Зарина <span>художник</span>
        </a>
        <nav className="jr-top__nav">
          <a href="#series">Серии</a>
          <a href="#exhibition">Выставка</a>
          <a href="#new">Новое</a>
          <a href="#contacts">Связаться</a>
        </nav>
      </header>

      <main>
        <section className="jr-hero jr-wrap" id="about">
          <div className="jr-hero__text">
            <p className="jr-kicker">Портфолио</p>
            <h1 className="jr-hero__title">
              Художник <em>Зарина</em>
            </h1>
            <p className="jr-hero__lead">{hero.text}</p>
          </div>
          <figure className="jr-hero__photo">
            <span className="jr-hero__hello">{hero.title}</span>
            <Media item={hero.photo} alt={hero.badge} />
          </figure>
        </section>

        <nav className="jr-index jr-wrap" aria-label="Серии">
          <span className="jr-kicker">Серии</span>
          <ol>
            {categories.map((c, i) => (
              <li key={c.id}>
                <a href={`#series-${c.id}`}>
                  <span>{pad(i + 1)}</span>
                  {c.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div id="series">
          {categories.map((c, i) => (
            <Chapter key={c.id} n={i + 1} category={c} onOpen={(index) => setViewer({ works: c.works, index })} />
          ))}
        </div>

        <section className="jr-event" id="exhibition">
          <div className="jr-event__inner jr-wrap">
            <div className="jr-event__text">
              <p className="jr-kicker">Событие</p>
              <h2 className="jr-event__title">{exhibition.title}</h2>
              <dl className="jr-event__meta">
                <div>
                  <dt>Даты</dt>
                  <dd>{exhibition.meta.dates}</dd>
                </div>
                <div>
                  <dt>Город</dt>
                  <dd>{exhibition.meta.place}</dd>
                </div>
                <div>
                  <dt>Формат</dt>
                  <dd>{exhibition.meta.format}</dd>
                </div>
              </dl>
              <p className="jr-event__lead">{exhibition.text}</p>
            </div>
            <Media item={exhibition.photo} alt={exhibition.title} className="jr-event__photo" />
          </div>
        </section>

        <section className="jr-also jr-wrap">
          <Media item={designer.photo} alt={designer.title} className="jr-also__photo" />
          <div>
            <p className="jr-kicker">Вторая любовь</p>
            <h2 className="jr-h2">
              <em>{designer.title}</em>
            </h2>
            <p className="jr-also__text">{designer.text}</p>
          </div>
        </section>

        <section className="jr-new jr-wrap" id="new">
          <div className="jr-section-head">
            <p className="jr-kicker">Новое</p>
            <h2 className="jr-h2">Новые картины</h2>
          </div>
          <div className="jr-new__list">
            {newWorks.map((w, i) => (
              <figure key={w.title} className="jr-new__item">
                <div className="jr-frame">
                  <Media item={w} alt={w.title} />
                </div>
                <figcaption>
                  <span>{pad(i + 1)}</span>
                  {w.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>

      <footer className="jr-footer" id="contacts">
        <div className="jr-wrap">
          <p className="jr-kicker">Связаться</p>
          <ul className="jr-footer__socials">
            {socials.map((s) => (
              <li key={s.title}>
                <a href={s.url} target="_blank" rel="noreferrer">
                  {s.title} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="jr-footer__bottom">
            <span className="jr-footer__sign">Заревна</span>
            <nav>
              <a href="#about">Обо мне</a>
              <a href="#series">Серии</a>
              <a href="#exhibition">Выставка</a>
            </nav>
            <span>© 2026 Зарина. Сайт сделан художницей</span>
          </div>
        </div>
      </footer>

      {viewer && (
        <Lightbox
          className="jr-lightbox"
          items={viewer.works}
          index={viewer.index}
          onChange={(index) => setViewer((v) => ({ ...v, index }))}
          onClose={() => setViewer(null)}
        />
      )}
    </div>
  );
}

function Chapter({ n, category, onOpen }) {
  const railRef = useRef(null);
  const scroll = (dir) => {
    const rail = railRef.current;
    rail.scrollBy({ left: dir * rail.clientWidth * 0.8, behavior: 'smooth' });
  };
  const count = category.works.length;

  return (
    <article className="jr-chapter jr-wrap" id={`series-${category.id}`}>
      <div className="jr-chapter__info">
        <span className="jr-chapter__num">{pad(n)}</span>
        <h2 className="jr-chapter__title">{category.title}</h2>
        <p className="jr-chapter__intro">{category.intro}</p>
        <div className="jr-chapter__controls">
          <span>
            {count} {plural(count, ['работа', 'работы', 'работ'])}
          </span>
          <button type="button" onClick={() => scroll(-1)} aria-label="Назад">
            ←
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label="Вперёд">
            →
          </button>
        </div>
      </div>
      <div className="jr-rail" ref={railRef}>
        {category.works.map((w, i) => (
          <button key={i} type="button" className="jr-work" onClick={() => onOpen(i)}>
            <span className="jr-frame">
              <Media item={w} alt={w.title} />
            </span>
            <span className="jr-work__label">
              <span>{pad(i + 1)}</span>
              {w.title}
              {w.refs && <em>с натуры</em>}
            </span>
          </button>
        ))}
      </div>
    </article>
  );
}
