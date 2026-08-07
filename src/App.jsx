import './index.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import ExperienceSection from './components/Experience'

function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar />
      <main id="main-content" tabIndex="-1">
        <Hero />
        <About />
        <ExperienceSection />
        <Projects />
        <Contact />
      </main>
    </>
  );
}

export default App;
