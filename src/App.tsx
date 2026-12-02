import './styles/portfolio.css';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/About';
import { TimelineSection } from './components/Timeline';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div id="top" className="page-shell">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <TimelineSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;