import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const CARD_COLORS = [
  'bg-sun text-ink',
  'bg-pop text-ink',
  'bg-paper text-ink',
  'bg-volt text-paper'
];

export const TiltCard = ({ children, className = '' }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotX = -(y / (rect.height / 2)) * 8;
    const rotY = (x / (rect.width / 2)) * 8;
    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
};

export const About = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 80%', 'end 30%']
  });

  const words = portfolioData.about.intro.split(' ');

  return (
    <section id="about" ref={sectionRef} aria-labelledby="about-heading" className="bg-paper py-24 sm:py-32">
      <div className="layer mx-auto max-w-7xl px-4 sm:px-8">
        <h2
          id="about-heading"
          className="mb-6 font-display text-xs font-bold uppercase tracking-[0.2em] text-volt sm:text-sm"
        >
          About Jay H. Kalathiya — Flutter, Mobile App &amp; AI Developer
        </h2>

        {/* Word-by-word Scrub Intro */}
        <p className="max-w-6xl font-display text-[clamp(2rem,5.4vw,5rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink">
          {words.map((word, i) => {
            const start = i / words.length;
            const end = (i + 1) / words.length;
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const opacity = useTransform(scrollYProgress, [start * 0.4, end * 0.55], [0.18, 1]);

            return (
              <motion.span
                key={i}
                style={{ opacity }}
                className="inline-block mr-[0.28em] will-change-transform"
              >
                {word}
              </motion.span>
            );
          })}
        </p>

        {/* Philosophy Blockquote Card */}
        <motion.blockquote
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ type: 'spring', stiffness: 100, damping: 16 }}
          className="mt-14 max-w-4xl rounded-4xl border-2 border-ink bg-volt p-7 text-xl font-medium leading-relaxed text-paper shadow-[8px_8px_0_#0e1030] sm:p-10 sm:text-2xl"
        >
          "{portfolioData.about.philosophy}"
        </motion.blockquote>

        {/* 4 Interactive 3D Tilt Stats Cards */}
        <ul className="mt-20 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4" aria-label="Key career highlights">
          {portfolioData.about.stats.map((stat, i) => (
            <motion.li
              key={stat.label}
              initial={{ opacity: 0, y: 60, rotate: i % 2 === 0 ? -6 : 6 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ type: 'spring', stiffness: 120, damping: 14, delay: i * 0.08 }}
            >
              <TiltCard className="h-full">
                <div
                  className={`flex h-full min-h-56 flex-col justify-between rounded-4xl border-2 border-ink p-6 shadow-[6px_6px_0_#0e1030] overflow-hidden ${
                    CARD_COLORS[i % CARD_COLORS.length]
                  }`}
                >
                  <p className={`font-display font-black leading-none tracking-tight break-words ${
                    stat.value.length > 4
                      ? 'text-[clamp(1.75rem,3.2vw,2.5rem)]'
                      : 'text-[clamp(2.6rem,5.5vw,4.2rem)] tabular-nums'
                  }`}>
                    {stat.value}
                  </p>
                  <p className="mt-6 text-lg font-semibold leading-snug">
                    {stat.label}
                  </p>
                </div>
              </TiltCard>
            </motion.li>
          ))}
        </ul>

        {/* Highlights List */}
        <ul className="mt-20 border-t-2 border-ink">
          {portfolioData.about.highlights.map((h, i) => (
            <motion.li
              key={h.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ type: 'spring', stiffness: 140, damping: 18 }}
              className="group relative overflow-hidden border-b-2 border-ink py-8 transition-[padding] duration-300 lg:group-hover:pl-4"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-display text-2xl font-black text-ink sm:text-3xl transition-colors group-hover:text-volt">
                  {h.title}
                </h3>
                <p className="text-base text-ink-soft sm:max-w-md sm:text-right font-medium">
                  {h.desc}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};
