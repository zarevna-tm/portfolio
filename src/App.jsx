import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Gallery from './components/Gallery.jsx';
import Showcase from './components/Showcase.jsx';
import NewWorks from './components/NewWorks.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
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
