import Media from './Media.jsx';
import { hero, sections } from '../data.js';

export default function Hero() {
  return (
    <section id={sections.about.id} className="container">
      <div className="card hero">
        <Media item={hero.photo} alt={hero.badge} className="hero__photo" />
        <div className="card__content">
          <h1 className="title">{hero.title}</h1>
          <p className="text-l">{hero.text}</p>
        </div>
        <span className="hero__badge">{hero.badge}</span>
      </div>
    </section>
  );
}
