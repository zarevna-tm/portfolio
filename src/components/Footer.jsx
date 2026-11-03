import Logo from './Logo.jsx';
import { sections, socials } from '../data.js';

export default function Footer() {
  return (
    <footer id={sections.contacts.id} className="footer container">
      <div className="footer__card">
        <div className="footer__columns">
          <div className="footer__column">
            <h2 className="title">Сайт</h2>
            <ul className="footer__links">
              {[sections.about, sections.works].map((s) => (
                <li key={s.id}>
                  <a className="footer__link" href={`#${s.id}`}>
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer__column">
            <h2 className="title">Соцсети</h2>
            <ul className="footer__links">
              {socials.map((s) => (
                <li key={s.title}>
                  <a className="footer__link" href={s.url} target="_blank" rel="noreferrer">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Logo stacked />
      </div>
    </footer>
  );
}
