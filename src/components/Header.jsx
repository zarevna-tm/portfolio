import Logo from './Logo.jsx';
import { sections } from '../data.js';

export default function Header() {
  return (
    <header id="top" className="header container">
      <nav className="header__nav">
        {[sections.works, sections.about, sections.contacts].map((s) => (
          <a key={s.id} className="header__link" href={`#${s.id}`}>
            {s.title}
          </a>
        ))}
      </nav>
      <a className="header__logo" href="#top" aria-label="В начало страницы">
        <Logo />
      </a>
    </header>
  );
}
