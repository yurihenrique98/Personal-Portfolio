import Navbar from "../layouts/Navbar";
import Footer from "../layouts/Footer";
import WhatIBring from "../sections/WhatIBring";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Projects from "../sections/Projects";
import Skills from "../sections/Skills";
import Timeline from "../sections/Timeline";
import Contact from "../sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />

      <main
        className="
          w-full
          overflow-x-clip
        "
      >
        <div
          style={{
            width: "92vw",
            marginLeft: "4vw",
          }}
        >
          <Hero />
          <About />
          <Projects />
          <Skills />
          <WhatIBring />
          <Timeline />
          <Contact />
        </div>
      </main>

      <Footer />
    </>
  );
}