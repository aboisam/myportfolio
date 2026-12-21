import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import About from './components/About';
import WorkProcess from './components/WorkProcess';
import Background from './components/Background';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <About />
        <WorkProcess />
        <Background />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
