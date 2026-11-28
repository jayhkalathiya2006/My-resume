import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ArrowDown, Sparkles } from 'lucide-react';
import { HoverTarget } from '../context/CursorContext';
import { portfolioData } from '../data/portfolioData';

const WAVE_BARS = 44;

export const Waveform = () => {
  const wrapRef = useRef(null);
  const barsRef = useRef([]);

  useEffect(() => {
    let intensity = 0.15;
    let prevPos = { x: 0, y: 0 };
    let animId = 0;
    let isVisible = true;

    const onPointerMove = (e) => {
      const dist = Math.hypot(e.clientX - prevPos.x, e.clientY - prevPos.y);
      prevPos = { x: e.clientX, y: e.clientY };
      intensity = Math.min(1, intensity + dist / 380);
    };

    const loop = (time) => {
      if (!isVisible || document.hidden) {
        animId = 0;
        return;
      }
      intensity = Math.max(0.12, intensity * 0.96);
      barsRef.current.forEach((bar, idx) => {
        if (!bar) return;
        const wave = Math.sin(time * 0.006 + idx * 0.55) * 0.5 + Math.sin(time * 0.011 + idx * 1.3) * 0.5;
        const scale = 0.12 + Math.abs(wave) * intensity;
        bar.style.transform = `scaleY(${Math.min(1, Math.max(0.08, scale))})`;
      });
      animId = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (!animId && isVisible && !document.hidden) {
        animId = requestAnimationFrame(loop);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
      },
      { threshold: 0 }
    );
    if (wrapRef.current) observer.observe(wrapRef.current);

    const onVisibilityChange = () => {
      if (!document.hidden) startLoop();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    startLoop();

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return (
    <div ref={wrapRef} className="flex h-16 items-center gap-0.75 sm:h-20" aria-hidden="true">
      {Array.from({ length: WAVE_BARS }).map((_, i) => {
        const color = i % 7 === 0 ? 'bg-pop' : i % 3 === 0 ? 'bg-sun' : 'bg-volt';
        return (
          <span
            key={i}
            ref={(el) => (barsRef.current[i] = el)}
            className={`block h-full w-1 origin-center rounded-full sm:w-1.25 ${color}`}
            style={{ transform: 'scaleY(0.2)' }}
          />
        );
      })}
    </div>
  );
};

export const Hero = ({ ready = true }) => {
  const containerRef = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  const xLeft = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const xRight = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const stickerRotate = useTransform(scrollYProgress, [0, 1], [0, 200]);

  // Rotate roles
  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % portfolioData.rotatingRoles.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  // Entrance GSAP animation
  useEffect(() => {
    if (!ready) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set('.hero-letter, .hero-fade, .hero-sticker', { opacity: 1, scale: 1 });
      return;
    }

    const tl = gsap.timeline();
    tl.from('.hero-letter', {
      x: () => gsap.utils.random(-400, 400),
      y: () => gsap.utils.random(-300, 300),
      rotation: () => gsap.utils.random(-140, 140),
      scale: () => gsap.utils.random(0.3, 2.2),
      opacity: 0,
      duration: 1.0,
      ease: 'expo.out',
      stagger: { each: 0.03, from: 'random' }
    })
      .from('.hero-sticker', {
        scale: 0,
        rotation: -140,
        duration: 0.8,
        ease: 'back.out(1.8)'
      }, '-=0.7')
      .fromTo('.hero-fade', {
        y: 30,
        opacity: 0
      }, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.07
      }, '-=0.6');

    return () => {
      tl.kill();
    };
  }, [ready]);

  // Dynamic interactive font weight proximity tracking (paused when offscreen or settled)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const letters = Array.from(containerRef.current?.querySelectorAll('.hero-letter') || []);
    if (!letters.length) return;

    let pointer = { x: -9999, y: -9999 };
    const weights = letters.map(() => 900);
    let animId = 0;
    let isVisible = true;

    const update = () => {
      animId = 0;
      if (!isVisible || document.hidden) return;

      let needsMoreFrames = false;
      letters.forEach((letter, i) => {
        const rect = letter.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dist = Math.hypot(pointer.x - centerX, pointer.y - centerY);
        const intensity = Math.max(0, 1 - dist / 320);

        const targetWeight = 900 - intensity * 600;
        const delta = targetWeight - weights[i];
        if (Math.abs(delta) > 0.5) {
          needsMoreFrames = true;
        }
        weights[i] += delta * 0.18;
        letter.style.fontWeight = Math.round(weights[i]);
        letter.style.color = intensity > 0.5 ? '#2f2bff' : '#0e1030';
      });

      if (needsMoreFrames) {
        animId = requestAnimationFrame(update);
      }
    };

    const onPointer = (e) => {
      pointer = { x: e.clientX, y: e.clientY };
      if (!animId && isVisible && !document.hidden) {
        animId = requestAnimationFrame(update);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    if (containerRef.current) observer.observe(containerRef.current);

    window.addEventListener('mousemove', onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('mousemove', onPointer);
    };
  }, []);

  const renderLetters = (word, align = '') => (
    <span className={`flex ${align}`} aria-hidden="true">
      {word.split('').map((char, i) => (
        <span
          key={i}
          className="hero-letter inline-block will-change-transform select-none"
          style={{ fontWeight: 900 }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );

  return (
    <section
      id="home"
      ref={containerRef}
      aria-label="Jay H. Kalathiya — Hero introduction"
      className="relative min-h-svh overflow-hidden pt-28 pb-10 sm:pt-32"
    >
      <div className="layer mx-auto max-w-7xl px-4 sm:px-8">
        {/* Top Status Pill */}
        <div className="hero-fade inline-flex max-w-full items-center gap-2 rounded-full border-2 border-ink bg-sun px-3.5 py-1.5 font-display text-xs font-bold text-ink shadow-[3px_3px_0_#0e1030] sm:px-4 sm:py-2 sm:text-sm">
          <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pop opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-pop" />
          </span>
          <span className="truncate">{portfolioData.announcement}</span>
        </div>

        {/* Giant Main Typographic Headline with visible H1 */}
        <h1
          aria-labelledby="hero-h1-label"
          className="relative mt-6 font-display leading-[0.88] tracking-[-0.04em] text-ink"
        >
          <span id="hero-h1-label" className="sr-only">
            Jay H. Kalathiya — Flutter Developer and Mobile App Developer
          </span>

          {/* First Name & Draggable Avatar Sticker Row */}
          <span className="flex items-center gap-2.5 sm:gap-6">
            <motion.span style={{ x: xLeft }} className="block shrink-0" aria-hidden="true">
              {renderLetters('Jay H.', 'text-[13.5vw] sm:text-[clamp(3.5rem,13vw,13.5rem)]')}
            </motion.span>

            {/* Draggable Avatar Sticker */}
            <motion.span
              className="hero-sticker block shrink-0 -mt-1 sm:-mt-4"
              style={{ rotate: stickerRotate }}
            >
              <HoverTarget variant="drag" label="Drag me" as="span" className="block">
                <motion.span
                  drag
                  dragSnapToOrigin
                  dragElastic={0.6}
                  whileHover={{ scale: 1.08 }}
                  whileDrag={{ scale: 1.18, rotate: 14 }}
                  className="relative block h-[clamp(3.8rem,10.5vw,10.5rem)] w-[clamp(3.8rem,10.5vw,10.5rem)] cursor-grab active:cursor-grabbing"
                >
                  {/* Spinning circular badge text */}
                  <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden="true">
                    <defs>
                      <path
                        id="ring"
                        d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0"
                      />
                    </defs>
                    <circle cx="100" cy="100" r="98" fill="#ff5ca8" />
                    <text className="fill-ink font-display text-[14px] font-bold tracking-[0.22em] uppercase">
                      <textPath href="#ring">
                        flutter developer * mobile apps * dart * python *
                      </textPath>
                    </text>
                  </svg>

                  {/* Optimized Responsive Avatar Portrait */}
                  <picture>
                    <source
                      type="image/webp"
                      srcSet={`${portfolioData.profileImage.webpSmall} 300w, ${portfolioData.profileImage.webp} 600w`}
                      sizes="(max-width: 640px) 72px, 112px"
                    />
                    <img
                      src={portfolioData.profileImage.fallback}
                      alt={portfolioData.profileImage.alt}
                      width={portfolioData.profileImage.width}
                      height={portfolioData.profileImage.height}
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      draggable="false"
                      className="absolute inset-[18%] h-[64%] w-[64%] rounded-full border-2 border-ink object-cover shadow-[4px_4px_0_#0e1030]"
                    />
                  </picture>
                </motion.span>
              </HoverTarget>
            </motion.span>
          </span>

          {/* Last Name */}
          <motion.span style={{ x: xRight }} className="block mt-1 sm:mt-2" aria-hidden="true">
            {renderLetters('Kalathiya', 'justify-start sm:justify-end text-[8.8vw] sm:text-[clamp(3rem,11.5vw,11.8rem)] sm:pr-[2vw]')}
          </motion.span>
        </h1>

        {/* Subtitle & Dynamic Rotating Tag */}
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="hero-fade mb-3 font-display text-base font-bold text-volt sm:text-lg">
              {portfolioData.title} • {portfolioData.location}
            </p>
            <p className="hero-fade text-xl font-medium leading-relaxed text-ink sm:text-2xl sm:leading-snug max-w-2xl">
              {portfolioData.intro}
            </p>

            <div className="hero-fade mt-6 flex flex-wrap items-center gap-3 font-display text-base font-bold sm:text-lg">
              <span className="text-ink-soft">Right now that means</span>
              <div className="relative inline-flex min-h-10 items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="inline-flex items-center rounded-full bg-volt px-4 py-1.5 text-sm font-bold text-paper shadow-[2px_2px_0_#0e1030] whitespace-nowrap"
                  >
                    {portfolioData.rotatingRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="hero-fade mt-10 flex flex-wrap gap-4">
              <HoverTarget
                as="a"
                href="#projects"
                aria-label="Explore Jay H. Kalathiya Flutter and AI projects"
                title="View Flutter, Mobile & Web Projects"
                onClick={(e) => {
                  e.preventDefault();
                  const target = document.querySelector('#projects');
                  if (target) {
                    if (window.__lenis) window.__lenis.scrollTo(target, { offset: -24, duration: 1.2 });
                    else target.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                variant="link"
                className="rounded-full border-2 border-ink bg-volt px-8 py-4 font-display text-lg font-bold text-paper shadow-[4px_4px_0_#0e1030] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#0e1030] hover:bg-volt-deep"
              >
                See the work
              </HoverTarget>

              <HoverTarget
                as="a"
                href="#contact"
                aria-label="Contact Jay H. Kalathiya to start a project or discuss Flutter roles"
                title="Start a Project with Jay H. Kalathiya"
                onClick={(e) => {
                  e.preventDefault();
                  const target = document.querySelector('#contact');
                  if (target) {
                    if (window.__lenis) window.__lenis.scrollTo(target, { offset: -24, duration: 1.2 });
                    else target.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                variant="link"
                className="rounded-full border-2 border-ink bg-paper px-8 py-4 font-display text-lg font-bold text-ink shadow-[4px_4px_0_#0e1030] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#0e1030] hover:bg-sun"
              >
                Start a project
              </HoverTarget>
            </div>
          </div>

          {/* Interactive Audio Waveform */}
          <div className="hero-fade lg:justify-self-end">
            <Waveform />
            <p className="mt-3 flex items-center gap-2 text-sm font-medium text-ink-soft">
              <Sparkles className="h-4 w-4 text-volt" aria-hidden="true" />
              <span>Move your cursor or finger. The waveform is listening.</span>
            </p>
          </div>
        </div>

        {/* Scroll down indicator */}
        <div className="mt-16 flex justify-center">
          <HoverTarget
            as="a"
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              const target = document.querySelector('#about');
              if (target) {
                if (window.__lenis) window.__lenis.scrollTo(target, { offset: -24, duration: 1.2 });
                else target.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            variant="link"
            aria-label="Scroll to About Jay H. Kalathiya section"
            title="Scroll to About Me"
            className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            <ArrowDown className="h-5 w-5 animate-bounce" aria-hidden="true" />
          </HoverTarget>
        </div>
      </div>
    </section>
  );
};
