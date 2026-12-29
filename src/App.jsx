import Hero from "./components/hero/Hero";
import Main from "./components/main/Main";
import Contact from "./components/contact/Contact";
import Footer from "./components/footer/Footer";
import { useEffect, useState } from "react";
import Skillss from "./components/Skills/Skills";

function App() {
  const [showScrollBTN, setshowScrollBTN] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setshowScrollBTN(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div id="up" className="container">
      <Hero />
      <div className="divider" />
      <Skillss />
      <div className="divider" />
      <Main />
      <div className="divider" />
      <Contact />
      <div className="divider" />
      <Footer />

      <a
        href="#up"
        aria-label="Scroll to top"
        className="icon-keyboard_arrow_up scroll2Top"
        style={{
          opacity: showScrollBTN ? 1 : 0,
          pointerEvents: showScrollBTN ? "auto" : "none",
          transition: "opacity 0.4s ease, background-color 0.2s ease",
        }}
      />
    </div>
  );
}

export default App;
