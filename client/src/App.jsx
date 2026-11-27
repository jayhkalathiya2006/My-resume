import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { CursorProvider } from './context/CursorContext';
import { Preloader } from './components/Preloader';
import { CanvasBackground } from './components/CanvasBackground';
import { ProgressBar } from './components/ProgressBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { About } from './components/About';
import { SkillsPlayground } from './components/SkillsPlayground';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function App({ isPrerender = false }) {
  const [isReady, setIsReady] = useState(isPrerender);

  useEffect(() => {
    if (isPrerender) return;

    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 1.1
    });

    window.__lenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [isPrerender]);

  useEffect(() => {
    if (isReady && !isPrerender) {
      const id = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 250);
      return () => clearTimeout(id);
    }
  }, [isReady, isPrerender]);

  return (
    <CursorProvider>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:border-2 focus:border-ink focus:bg-sun focus:px-5 focus:py-2.5 focus:font-display focus:text-sm focus:font-bold focus:text-ink focus:shadow-[4px_4px_0_#0e1030]"
      >
        Skip to main content
      </a>

      {!isPrerender && <Preloader onDone={() => setIsReady(true)} />}
      <CanvasBackground />
      <ProgressBar />
      <Navbar />

      <main id="main-content">
        <Hero ready={isReady} />

        <Marquee
          items={[
            'Flutter',
            'Dart',
            'Python',
            'FastAPI',
            'HTML',
            'CSS',
            'UI/UX',
            'Mobile Development',
            'AI Tools'
          ]}
          className="bg-volt text-sun"
        />

        <About />

        <SkillsPlayground />

        <Experience />

        <Marquee
          items={[
            'Founder @ NO FOUND AI Tech Solution',
            'Flutter Developer',
            'Visyom AI',
            'AI-Powered Solutions',
            'Python & FastAPI',
            'Cross-Platform Apps',
            'Figma to Flutter',
            'Google Play Store'
          ]}
          className="bg-sun text-ink"
          reverse={true}
        />

        <Projects />

        <Education />

        <Contact />

        <Footer />
      </main>
    </CursorProvider>
  );
}
