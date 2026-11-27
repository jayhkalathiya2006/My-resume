import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import { HoverTarget } from '../context/CursorContext';

const NAV_ITEMS = [
  { name: 'About', href: '#about', label: 'About Jay H. Kalathiya — Flutter & AI Developer' },
  { name: 'Skills', href: '#skills', label: 'Flutter, Dart, Python & FastAPI Technical Skills' },
  { name: 'Experience', href: '#experience', label: 'Experience at NO FOUND AI Tech Solution and Visyom AI' },
  { name: 'Work', href: '#projects', label: 'Selected Flutter Mobile and Web Projects' },
  { name: 'Contact', href: '#contact', label: 'Contact Jay H. Kalathiya in Surat, Gujarat, India' }
];

export const RollText = ({ children, secondaryColor = 'text-volt' }) => (
  <span className="relative block overflow-hidden">
    <span className="block transition-transform duration-300 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:-translate-y-full">
      {children}
    </span>
    <span
      aria-hidden="true"
      className={`absolute left-0 top-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:translate-y-0 ${secondaryColor}`}
    >
      {children}
    </span>
  </span>
);

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const { scrollY } = useScroll();

  // Auto-hide navbar on scroll down, show on scroll up
  useEffect(() => {
    return scrollY.on('change', (latest) => {
      const prev = scrollY.getPrevious() ?? 0;
      setIsHidden(latest > prev && latest > 240 && !isOpen);
    });
  }, [scrollY, isOpen]);

  // Track active section with IntersectionObserver
  useEffect(() => {
    const sectionEls = NAV_ITEMS.map((item) => document.querySelector(item.href)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    sectionEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href) => (e) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      if (window.__lenis) {
        window.__lenis.scrollTo(target, { offset: -24, duration: 1.2 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <motion.header
        animate={{ y: isHidden ? -120 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 32 }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border-2 border-ink bg-paper/90 py-2 pl-5 pr-2 shadow-[4px_4px_0_#0e1030] backdrop-blur-md">
          {/* Brand Name */}
          <HoverTarget
            as="a"
            href="#home"
            onClick={handleNavClick('#home')}
            aria-label="Jay H. Kalathiya — Back to top"
            title="Jay H. Kalathiya — Flutter Developer Portfolio"
            className="group font-display text-base font-bold tracking-tight text-ink"
            variant="link"
          >
            <RollText>Jay H. Kalathiya</RollText>
          </HoverTarget>

          {/* Desktop Nav Links */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary portfolio sections">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <HoverTarget
                  key={item.name}
                  as="a"
                  href={item.href}
                  onClick={handleNavClick(item.href)}
                  aria-label={item.label}
                  title={item.label}
                  variant="link"
                  className={`group relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${isActive ? 'text-paper' : 'text-ink hover:text-volt'
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-volt"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative">
                    <RollText secondaryColor={isActive ? 'text-sun' : 'text-volt'}>
                      {item.name}
                    </RollText>
                  </span>
                </HoverTarget>
              );
            })}

            {/* Resume CV Download Button */}
            <HoverTarget
              as="a"
              href="/Jay_H_Kalathiya_Resume.pdf"
              download="Jay_H_Kalathiya_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download Jay H. Kalathiya Resume PDF"
              title="Download Jay H. Kalathiya — Flutter Developer Resume PDF"
              variant="link"
              label="PDF"
              className="group ml-2 flex items-center gap-1.5 rounded-full border-2 border-ink bg-sun px-4 py-2 text-xs font-bold text-ink transition-transform hover:scale-105"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </HoverTarget>

            {/* Let's Talk CTA */}
            <HoverTarget
              as="a"
              href="#contact"
              onClick={handleNavClick('#contact')}
              aria-label="Start a project or contact Jay H. Kalathiya"
              title="Contact Jay H. Kalathiya"
              variant="link"
              className="group ml-2 block rounded-full bg-pop px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-sun"
            >
              <RollText secondaryColor="text-ink">Let's talk</RollText>
            </HoverTarget>
          </nav>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-paper lg:hidden"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls={isOpen ? 'mobile-nav-drawer' : undefined}
          >
            {isOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-20 z-40 rounded-3xl border-2 border-ink bg-paper p-6 shadow-[8px_8px_0_#0e1030] lg:hidden"
          >
            <nav className="flex flex-col gap-3 font-display" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={handleNavClick(item.href)}
                  aria-label={item.label}
                  className="rounded-2xl border-2 border-transparent px-4 py-3 text-2xl font-black text-ink transition-colors hover:border-ink hover:bg-sun"
                >
                  {item.name}
                </a>
              ))}
              <div className="mt-4 flex flex-col gap-3 pt-3 border-t-2 border-ink">
                <a
                  href="/Jay_H_Kalathiya_Resume.pdf"
                  download="Jay_H_Kalathiya_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download Jay H. Kalathiya Resume PDF"
                  className="flex items-center justify-center gap-2 rounded-full border-2 border-ink bg-sun py-3 text-base font-bold text-ink"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
                <a
                  href="#contact"
                  onClick={handleNavClick('#contact')}
                  aria-label="Contact Jay H. Kalathiya"
                  className="flex items-center justify-center rounded-full bg-pop py-3.5 text-base font-bold text-ink"
                >
                  Let's talk
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
