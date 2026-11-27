import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Publications from "./components/Publications";
import Contact from "./components/Contact";

const App = () => (
  <>
    <a className="skip" href="#about">Skip to content</a>
    <Navbar />
    <main>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Publications />
      <Contact />
    </main>
    <footer className="footer">
      <div className="wrap footer__inner">
        <p>© {new Date().getFullYear()} Manav Jain</p>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  </>
);

export default App;