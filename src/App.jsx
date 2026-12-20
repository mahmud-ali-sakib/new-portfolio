import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";
import { ReactLenis } from 'lenis/react'
import { useGSAP } from '@gsap/react';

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

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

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
    <ReactLenis root />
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
    </>
  );
}

export default App;
