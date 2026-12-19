import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onOpenQuote: (defaultCategory?: string) => void;
}

const NAV_LINKS = [
  { label: 'Products', href: '#products' },
  { label: 'Workspace', href: '#workspace' },
  { label: 'OEM Solutions', href: '#oem' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuote }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#products');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = NAV_LINKS.map((l) => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            setActiveHref(`#${sections[i]}`);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-[#175DC8]/10 shadow-[0_8px_30px_rgba(18,36,61,0.06)] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a
          href="#top"
          aria-label="BluePocket Global Home"
          className="rounded-xl focus-visible:outline-2 focus-visible:outline-[#175DC8]"
        >
          <BrandLogo layout="horizontal" theme="light" />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1 bg-[#EDF4FF]/80 backdrop-blur-sm p-1.5 rounded-full border border-[#175DC8]/10">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveHref(link.href)}
                className={`relative px-4 py-1.5 text-sm font-semibold rounded-full transition-colors duration-200 ${
                  isActive ? 'text-white' : 'text-[#12243D]/80 hover:text-[#175DC8]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-[#175DC8] rounded-full -z-10 shadow-sm"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#175DC8] text-white font-display font-semibold text-sm shadow-[0_6px_20px_rgba(23,93,200,0.28)] hover:bg-[#11479B] hover:shadow-[0_8px_24px_rgba(23,93,200,0.38)] active:scale-[0.98] transition-all cursor-pointer"
          >
            <span>Enquire Now</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden p-2.5 rounded-xl bg-[#EDF4FF] text-[#12243D] hover:bg-[#DCEAFF] transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden absolute top-full inset-x-0 bg-white border-b border-[#175DC8]/15 shadow-xl px-4 py-5"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    setActiveHref(link.href);
                    setMobileOpen(false);
                  }}
                  className="px-4 py-3 rounded-xl text-base font-semibold text-[#12243D] hover:bg-[#EDF4FF] hover:text-[#175DC8] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenQuote();
                }}
                className="mt-3 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#175DC8] text-white font-display font-semibold text-sm shadow-md"
              >
                <span>Enquire Now</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
