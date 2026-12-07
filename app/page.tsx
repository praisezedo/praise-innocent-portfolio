import Footer from "./components/Footer";
import Navbar from "./components/NavBar";
import Providers from "./components/Providers";
import ScrollProgress from "./components/ScrollProgress";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Education from "./sections/Education";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Vision from "./sections/Vision";

export default function Home() {
  return (
    <Providers>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Vision />
        <Contact />
      </main>
      <Footer />
    </Providers>
  );
}
