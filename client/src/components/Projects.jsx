import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Lock, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { HoverTarget } from '../context/CursorContext';

const GithubIcon = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const CATEGORIES = ['All', 'Mobile Application', 'Real Estate CRM', 'Food Delivery Platform', 'Social Media Mobile Application'];

export const Projects = () => {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [hoveredProject, setHoveredProject] = useState(null);

  const filteredProjects = selectedFilter === 'All'
    ? portfolioData.projects
    : portfolioData.projects.filter((p) => p.category === selectedFilter);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="bg-sun py-24 text-ink sm:py-32">
      <div className="layer mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <motion.h2
              id="projects-heading"
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ type: 'spring', stiffness: 90, damping: 15 }}
              className="font-display text-[clamp(3rem,10vw,9.5rem)] font-black leading-[0.88] tracking-tighter"
            >
              Selected{' '}
              <br />
              <span className="outline-text">work</span>
            </motion.h2>

            <p className="mt-6 max-w-xl text-xl font-medium sm:text-2xl">
              Production-grade Flutter &amp; Dart mobile applications, multi-panel CRM and delivery platforms, and responsive UI/UX interfaces.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedFilter === cat;
              return (
                <HoverTarget
                  key={cat}
                  as="button"
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedFilter(cat)}
                  variant="link"
                  className={`relative rounded-full border-2 border-ink px-5 py-2.5 font-display text-sm font-bold transition-colors ${
                    isSelected ? 'text-paper' : 'bg-paper text-ink hover:bg-pop'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative">{cat}</span>
                </HoverTarget>
              );
            })}
          </div>
        </div>

        {/* Project Rows */}
        <motion.ul
          layout
          aria-label="Project list"
          className="mt-16 border-t-2 border-ink"
          onMouseLeave={() => setHoveredProject(null)}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj, idx) => {
              const hasLive = Boolean(proj.link);

              return (
                <motion.li
                  key={proj.id}
                  layout
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -80 : 80 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ type: 'spring', stiffness: 140, damping: 18 }}
                  onMouseEnter={() => setHoveredProject(proj)}
                  className="group relative overflow-hidden border-b-2 border-ink transition-colors"
                >
                  {/* Sliding Hover Underlay */}
                  <span className="absolute inset-0 origin-left scale-x-0 bg-ink transition-transform duration-300 ease-out group-hover:scale-x-100" aria-hidden="true" />

                  <article className="relative">
                    <HoverTarget
                      as="div"
                      variant="view"
                      label={hasLive ? 'Open Play Store' : proj.github ? 'Code' : 'Private'}
                      className={`relative z-10 flex flex-col justify-between gap-6 p-6 transition-colors duration-300 group-hover:text-paper sm:p-10 lg:flex-row lg:items-center ${
                        hasLive ? 'cursor-pointer' : ''
                      }`}
                    >
                      {/* Left Details */}
                      <div className="lg:max-w-md">
                        <div className="flex items-center gap-3">
                          <span className="rounded-full border border-current px-3 py-1 font-display text-xs font-bold uppercase tracking-wider">
                            {proj.category}
                          </span>
                          <span className="text-sm font-semibold opacity-70">
                            {proj.period}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-3xl font-black leading-tight sm:text-5xl transition-transform duration-300 group-hover:translate-x-2">
                          {proj.title}
                        </h3>
                        <p className="mt-1 text-base font-semibold text-volt group-hover:text-sun">
                          {proj.subtitle}
                        </p>
                      </div>

                      {/* Middle Description & Tech */}
                      <div className="lg:max-w-lg">
                        <p className="text-base leading-relaxed opacity-90 sm:text-lg font-medium">
                          {proj.description}
                        </p>

                        {proj.features && proj.features.length > 0 && (
                          <ul className="mt-3 grid grid-cols-1 gap-1 text-xs font-semibold opacity-85 sm:grid-cols-2">
                            {proj.features.slice(0, 4).map((feat, fIdx) => (
                              <li key={fIdx} className="flex items-center gap-1.5">
                                <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                                <span className="truncate">{feat}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        <div className="mt-4 flex flex-wrap gap-2">
                          {proj.tech.map((t) => (
                            <span
                              key={t}
                              className="rounded-full border border-current px-3 py-1 text-xs font-bold transition-colors group-hover:bg-paper/10"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Right Action Indicator / Links */}
                      <div className="flex items-center gap-3 shrink-0">
                        {proj.isPrivate || (!proj.github && !proj.link) ? (
                          <div className="flex items-center gap-2 rounded-full border-2 border-current px-4 py-2 font-display text-xs font-bold">
                            <Lock className="h-4 w-4" aria-hidden="true" />
                            <span>Private Project</span>
                          </div>
                        ) : (
                          <>
                            {proj.github && (
                              <a
                                href={proj.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`GitHub repository for ${proj.title}`}
                                className="relative z-20 flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink shadow-[3px_3px_0_#0e1030] transition-transform hover:scale-110 hover:bg-sun"
                              >
                                <GithubIcon className="h-5 w-5" />
                              </a>
                            )}
                            {proj.link && (
                              <a
                                href={proj.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${proj.title} on Google Play Store`}
                                title={`Open ${proj.title} on Google Play Store`}
                                className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-volt px-5 py-2.5 font-display text-xs font-bold text-paper shadow-[3px_3px_0_#0e1030] transition-all group-hover:scale-105 group-hover:bg-pop group-hover:text-ink after:absolute after:inset-0 focus-visible:outline-none"
                              >
                                <span>Play Store</span>
                                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                              </a>
                            )}
                          </>
                        )}
                      </div>
                    </HoverTarget>
                  </article>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>

        {/* Floating Hover Badge Preview */}
        {hoveredProject && (
          <div className="mt-8 hidden lg:flex items-center justify-between rounded-2xl border-2 border-ink bg-volt px-6 py-4 text-paper shadow-[6px_6px_0_#0e1030]">
            <div className="flex items-center gap-3">
              <Sparkles className="h-5 w-5 text-sun" aria-hidden="true" />
              <span className="font-display font-bold">Featured Highlight:</span>
              <span className="font-medium text-sun">{hoveredProject.highlight}</span>
            </div>
            <div className="font-display text-xs font-bold uppercase tracking-wider text-paper/80">
              Stack: {hoveredProject.tech.slice(0, 3).join(' • ')}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
