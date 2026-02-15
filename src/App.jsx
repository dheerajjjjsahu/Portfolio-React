import { Navbar } from "./layout/Navbar";
import { Hero } from "./Section/Hero";
import { About } from "./Section/About";
import { Projects } from "./Section/Project";
import { Experience } from "./Section/Experience";
import { Testimonials } from "./Section/Testimonial";
import { Contact } from "./Section/Contact";
import { Footer } from "./layout/Footer";

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
