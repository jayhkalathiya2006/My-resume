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

        {/* Descriptive Internal Navigation Links */}
        <nav aria-label="Footer portfolio navigation" className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-paper/15 pt-8 text-sm font-semibold">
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
        </nav>

        {/* Bottom Credits & Copyright */}
        <div className="mt-8 flex flex-col gap-4 border-t border-paper/20 pt-8 sm:flex-row sm:items-center sm:justify-between text-sm font-medium">
          <p className="text-paper/80">
            © {CURRENT_YEAR} {portfolioData.name}. All rights reserved. • {portfolioData.location}
          </p>

          <p className="text-paper/60">
            Flutter Developer &amp; Founder @ NO FOUND AI Tech Solution
          </p>
        </div>
      </div>
    </footer>
  );
};
