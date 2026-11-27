import React from 'react';
import { portfolioData } from '../data/portfolioData';

const FOOTER_LINKS = [
  { label: 'About Jay H. Kalathiya', href: '#about' },
  { label: 'Flutter & Python Skills', href: '#skills' },
  { label: 'Work Experience', href: '#experience' },
  { label: 'Mobile & Web Projects', href: '#projects' },
  { label: 'MCA & BCA Education', href: '#education' },
  { label: 'Contact Jay', href: '#contact' },
  { label: 'Resume (PDF)', href: '/Jay_H_Kalathiya_Resume.pdf', external: true }
];

const GithubIcon = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const CURRENT_YEAR = new Date().getFullYear();

export const Footer = () => {
  return (
    <footer className="bg-ink pt-20 pb-12 text-paper">
      <div className="layer mx-auto max-w-7xl px-4 sm:px-8">
        {/* Giant Typographic Footer */}
        <div className="select-none pb-2">
          <p className="font-display text-[clamp(2.25rem,10.5vw,8.5rem)] font-black leading-[0.94] tracking-[-0.03em] text-volt opacity-90">
            <span className="block">Jay H.</span>
            <span className="block">Kalathiya</span>
          </p>
        </div>

        {/* Descriptive Internal Navigation & Personal Profile Links */}
        <nav aria-label="Footer portfolio navigation" className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-paper/15 pt-8 text-sm font-semibold">
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                {...(link.external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                className="text-paper/80 transition-colors hover:text-sun"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {portfolioData.github && (
              <a
                href={portfolioData.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Jay H. Kalathiya GitHub Profile (opens in a new tab)"
                title="Jay H. Kalathiya on GitHub"
                className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-4 py-1.5 text-paper/90 transition-colors hover:border-sun hover:text-sun"
              >
                <GithubIcon />
                <span>GitHub Profile</span>
              </a>
            )}
            {portfolioData.linkedin && (
              <a
                href={portfolioData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Jay H. Kalathiya LinkedIn Profile (opens in a new tab)"
                title="Jay H. Kalathiya on LinkedIn"
                className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-4 py-1.5 text-paper/90 transition-colors hover:border-sun hover:text-sun"
              >
                <LinkedinIcon />
                <span>LinkedIn Profile</span>
              </a>
            )}
          </div>
        </nav>

        {/* Bottom Credits & Copyright */}
        <div className="mt-8 flex flex-col gap-4 border-t border-paper/20 pt-8 sm:flex-row sm:items-center sm:justify-between text-sm font-medium">
          <p className="text-paper/80">
            © {CURRENT_YEAR} {portfolioData.name}. All rights reserved. • {portfolioData.location}
          </p>

          <p className="text-paper/60">
            Flutter Developer &amp; AI Solutions Founder @ NO FOUND AI Tech Solution
          </p>
        </div>
      </div>
    </footer>
  );
};
