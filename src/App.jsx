import { useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Gallery from './components/Gallery.jsx';
import Showcase from './components/Showcase.jsx';
import NewWorks from './components/NewWorks.jsx';
import Footer from './components/Footer.jsx';
import Journal from './designs/journal/Journal.jsx';
import GalleryDesign from './designs/gallery/GalleryDesign.jsx';
import { DESIGNS, initialDesign, saveDesign, showDesignSwitch } from './designs.js';

function Original() {
  return (
    <>
      <Header />
      <main className="page">
        <Hero />
        <Gallery />
        <Showcase />
        <NewWorks />
      </main>
      <Footer />
    </>
  );
}

const VIEWS = { original: Original, journal: Journal, gallery: GalleryDesign };

export default function App() {
  const [design, setDesign] = useState(initialDesign);
  const View = VIEWS[design];

  const select = (next) => {
    setDesign(next);
    saveDesign(next);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <>
      <View />
      {showDesignSwitch && (
        <nav className="design-switch" aria-label="Выбор дизайна">
          {Object.entries(DESIGNS).map(([key, title]) => (
            <button key={key} type="button" aria-pressed={design === key} onClick={() => select(key)}>
              {title}
            </button>
          ))}
        </nav>
      )}
    </>
  );
}
