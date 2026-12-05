import { useState } from 'react';
import Media from '../../components/Media.jsx';
import Lightbox from '../../components/Lightbox.jsx';
import plural from '../plural.js';
import { categories, hero, newWorks, showcase, socials } from '../../data.js';
import { useFonts } from '../../designs.js';
import './gallery.css';

const FONTS =
  'https://fonts.googleapis.com/css2?family=Onest:wght@300;400;500&family=IBM+Plex+Mono:wght@400;500&display=swap&subset=cyrillic';

const pad = (n) => String(n).padStart(2, '0');

const totalWorks = categories.reduce((sum, c) => sum + c.works.length, 0);

export default function GalleryDesign() {
  useFonts(FONTS);
  const [categoryIndex, setCategoryIndex] = useState(0);
  const [view, setView] = useState('grid');
  const [viewer, setViewer] = useState(null);
  const [preview, setPreview] = useState(null);
  const category = categories[categoryIndex];
  const [exhibition, designer] = showcase;

  const open = (index) => setViewer(index);

  return (
    <div className="gl">
      <header className="gl-top" id="top">
        <a href="#top" className="gl-top__name">
          Зарина
        </a>
        <nav className="gl-top__nav gl-mono">
          <a href="#works">Работы</a>
          <a href="#exhibition">Выставка</a>
          <a href="#new">Новое</a>
          <a href="#contacts">Контакты</a>
        </nav>
      </header>

      <main>
        <section className="gl-hero gl-wrap" id="about">
          <p className="gl-mono gl-label">Художник — Зарина</p>
          <h1 className="gl-hero__statement">
            {hero.title}{' '}
            <span className="gl-hero__inline">
              <Media item={hero.photo} alt={hero.badge} />
            </span>{' '}
            {hero.text}
          </h1>
          <dl className="gl-hero__facts gl-mono">
            <div>
              <dt>Серий</dt>
              <dd>{pad(categories.length)}</dd>
            </div>
            <div>
              <dt>Работ</dt>
              <dd>{pad(totalWorks)}</dd>
            </div>
            <div>
              <dt>Первая выставка</dt>
              <dd>{exhibition.meta.dates.split(' ').pop()}</dd>
            </div>
          </dl>
        </section>

        <section className="gl-works gl-wrap" id="works">
          <div className="gl-works__head">
            <h2 className="gl-h2">Работы</h2>
            <div className="gl-toggle gl-mono" role="group" aria-label="Вид">
              <button type="button" aria-pressed={view === 'grid'} onClick={() => setView('grid')}>
                Сетка
              </button>
              <button type="button" aria-pressed={view === 'list'} onClick={() => setView('list')}>
                Список
              </button>
            </div>
          </div>

          <div className="gl-tabs" role="tablist">
            {categories.map((c, i) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={i === categoryIndex}
                className="gl-tab"
                onClick={() => setCategoryIndex(i)}
              >
                {c.title}
                <sup className="gl-mono">{pad(c.works.length)}</sup>
              </button>
            ))}
          </div>

          <div className="gl-intro">
            <p className="gl-mono gl-label">
              {pad(categoryIndex + 1)} / {pad(categories.length)}
            </p>
            <p className="gl-intro__text">{category.intro}</p>
          </div>

          {view === 'grid' ? (
            <div className="gl-grid" key={category.id}>
              {category.works.map((w, i) => (
                <button key={i} type="button" className="gl-card" onClick={() => open(i)}>
                  <Media item={w} alt={w.title} className="gl-card__img" />
                  <span className="gl-card__label gl-mono">
                    <span>{pad(i + 1)}</span>
                    {w.title}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <ol className="gl-list" key={category.id} onMouseLeave={() => setPreview(null)}>
              {category.works.map((w, i) => (
                <li key={i}>
                  <button
                    type="button"
                    className="gl-row"
                    onClick={() => open(i)}
                    onMouseMove={(e) => setPreview({ item: w, x: e.clientX, y: e.clientY })}
                  >
                    <span className="gl-mono">{pad(i + 1)}</span>
                    <Media item={w} alt="" className="gl-row__thumb" />
                    <span className="gl-row__title">{w.title}</span>
                    <span className="gl-mono gl-row__meta">{w.refs ? 'с натуры' : category.title}</span>
                    <span className="gl-row__arrow" aria-hidden="true">
                      →
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          )}
        </section>

        <section className="gl-event gl-wrap" id="exhibition">
          <Media item={exhibition.photo} alt={exhibition.title} className="gl-event__photo" />
          <div className="gl-event__card">
            <p className="gl-mono gl-label">Выставка</p>
            <h2 className="gl-h2">{exhibition.title}</h2>
            <dl className="gl-table gl-mono">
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
            <p className="gl-event__text">{exhibition.text}</p>
          </div>
        </section>

        <section className="gl-also gl-wrap">
          <p className="gl-mono gl-label">Также</p>
          <div>
            <h2 className="gl-h2">{designer.title}</h2>
            <p className="gl-also__text">{designer.text}</p>
          </div>
          <Media item={designer.photo} alt={designer.title} className="gl-also__photo" />
        </section>

        <section className="gl-new gl-wrap" id="new">
          <div className="gl-works__head">
            <h2 className="gl-h2">Новые картины</h2>
            <span className="gl-mono gl-label">{pad(newWorks.length)}</span>
          </div>
          <div className="gl-new__list">
            {newWorks.map((w, i) => (
              <figure key={w.title} className="gl-new__item">
                <Media item={w} alt={w.title} className="gl-new__img" />
                <figcaption className="gl-mono">
                  <span>{pad(i + 1)}</span>
                  {w.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>

      <footer className="gl-footer gl-wrap" id="contacts">
        <h2 className="gl-footer__title">Связаться</h2>
        <ul className="gl-footer__links">
          {socials.map((s) => (
            <li key={s.title}>
              <a href={s.url} target="_blank" rel="noreferrer">
                <span>{s.title}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="gl-footer__bottom gl-mono">
          <span>© 2026 Зарина</span>
          <span>
            {categories.length} {plural(categories.length, ['серия', 'серии', 'серий'])} · {totalWorks}{' '}
            {plural(totalWorks, ['работа', 'работы', 'работ'])}
          </span>
          <span>Сайт сделан художницей</span>
        </div>
      </footer>

      {preview && view === 'list' && (
        <div className="gl-preview" style={{ transform: `translate(${preview.x + 24}px, ${preview.y - 120}px)` }}>
          <Media item={preview.item} alt="" />
        </div>
      )}

      {viewer !== null && (
        <Lightbox
          className="gl-lightbox"
          items={category.works}
          index={viewer}
          onChange={setViewer}
          onClose={() => setViewer(null)}
        />
      )}
    </div>
  );
}
