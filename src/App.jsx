import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";
import { ReactLenis } from 'lenis/react'
import { useGSAP } from '@gsap/react';
import { useEffect, useState } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

import About from "./components/About";
import Certificates from "./components/Certificates";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Skill from "./components/Skill";
import Work from "./components/Work";

function App() {
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = ({ matches }) => setReducedMotion(matches);
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useGSAP(() => {
    if (reducedMotion) return;

    const elements = gsap.utils.toArray('.reveal-up');

    elements.forEach((element) => (
      gsap.from(element, {
        y: 80,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 88%',
          toggleActions: 'play none none reverse',
        },
      })
    ));
  });

  return (
    <>
    <ReactLenis root options={{ smoothWheel: !reducedMotion }}>
      <Header/>
      <main>
        <Hero/>
        <About/>
        <Skill/>
        <Certificates/>
        <Work/>
        <Contacts/>
      </main>
      <Footer/>
    </ReactLenis>
    </>
  );
}

export default App;
