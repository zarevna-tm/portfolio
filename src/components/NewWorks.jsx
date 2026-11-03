import Media from './Media.jsx';
import { newWorks } from '../data.js';

export default function NewWorks() {
  return (
    <section className="new-works container">
      <h2 className="title">Новые картины</h2>
      <div className="new-works__list">
        {newWorks.map((work) => (
          <figure key={work.title} className="new-works__item">
            <Media item={work} alt={work.title} className="new-works__img" />
            <figcaption className="new-works__caption">{work.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
