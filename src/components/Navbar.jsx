import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 lg:px-10 pt-4">
      <nav
        aria-label="Primary Navigation"
        className={`max-w-7xl mx-auto rounded-full px-5 sm:px-7 h-14 flex items-center justify-between transition-all duration-300 ${
          scrolled || menuOpen
            ? 'bg-[#0E0E10]/90 backdrop-blur-xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
            : 'bg-[#0C0C0E]/60 backdrop-blur-md border border-white/10'
        }`}
      >
        {/* Modern Geometric Logo */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 text-white hover:opacity-90 transition-opacity"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="w-5 h-5 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
          </svg>
          <span className="font-semibold text-sm sm:text-base tracking-tight">
            ARCHE<span className="font-light text-zinc-400">form</span>
          </span>
        </a>

        {/* Center Nav Links */}
        <ul className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-xs font-normal text-zinc-400 hover:text-white transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#contact"
            className="px-3.5 py-1.5 text-xs font-normal text-zinc-300 hover:text-white transition-colors"
          >
            Consult
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-[#070708] text-xs font-medium hover:bg-zinc-200 transition-colors"
          >
            <span>Start Project</span>
            <span aria-hidden="true" className="text-[11px]">
              &rarr;
            </span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="lg:hidden flex flex-col justify-center items-end gap-1.5 w-9 h-9 text-white"
        >
          <span
            className={`block h-[1.5px] bg-white transition-all duration-300 ${
              menuOpen ? 'w-5 rotate-45 translate-y-[3.5px]' : 'w-5'
            }`}
          />
          <span
            className={`block h-[1.5px] bg-zinc-400 transition-all duration-300 ${
              menuOpen ? 'w-5 -rotate-45 -translate-y-[3.5px]' : 'w-3.5'
            }`}
          />
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
            className="lg:hidden max-w-7xl mx-auto mt-2 rounded-2xl bg-[#111113]/95 backdrop-blur-xl border border-white/10 p-6 flex flex-col gap-4"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm text-zinc-300 hover:text-white transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#070708] py-3 text-xs font-medium"
            >
              Start Project &rarr;
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
