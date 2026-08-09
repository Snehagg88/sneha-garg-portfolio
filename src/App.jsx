import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Experience from "./components/Experience/Experience";
import Projects from "./components/Projects/Projects";
import HowIBuild from "./components/HowIBuild/HowIBuild";
import Skills from "./components/Skills/Skills";
import Achievements from "./components/Achievements/Achievements";
import Certifications from "./components/Certifications/Certifications";
import Positions from "./components/Positions/Positions";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import ScrollProgress from "./components/ScrollProgress/ScrollProgress";

function App() {
  return (
    <>
      <ScrollProgress />

      <Navbar />

      <main>
        <Hero />
        <Experience />
        <Projects />
        <HowIBuild />
        <Skills />
        <Achievements />
        <Certifications />
        <Positions />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;