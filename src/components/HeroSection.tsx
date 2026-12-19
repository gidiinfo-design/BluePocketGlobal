import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  AnimatePresence,
} from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY_INFO } from '../data/brandData';

const ThreeProductStage = lazy(() =>
  import('./ThreeProductStage').then((m) => ({ default: m.ThreeProductStage }))
);

interface HeroSpotlightSpec {
  id: string;
  title: string;
  category: string;
  tagline: string;
  range: [number, number, number, number];
}

const HERO_SPOTLIGHTS: HeroSpotlightSpec[] = [
  {
    id: 'charger',
    title: '67W GaN Fast Charger',
    category: 'Mobile Accessories',
    tagline: 'PD Fast Charging · Multi-Device Compatible · Compact & Safe',
    range: [0.10, 0.24, 0.34, 0.46],
  },
  {
    id: 'backpack',
    title: 'Commuter Laptop Pack',
    category: 'Bags & Travel',
    tagline: 'Padded Tech Bay · Smart Pocket Organization · Custom Branding Ready',
    range: [0.40, 0.54, 0.64, 0.76],
  },
  {
    id: 'mousepad',
    title: 'Workspace Desk Pad',
    category: 'IT Peripherals',
    tagline: 'Reversible Vegan Leather · 68.6 × 45 cm · Water Resistant',
    range: [0.70, 0.82, 0.91, 1.0],
  },
];

interface HeroSectionProps {
  onOpenQuote: (defaultCategory?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenQuote }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<number>(0);
  const [activeModelIndex, setActiveModelIndex] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 22,
    restDelta: 0.001,
  });

  useEffect(() => {
    return smoothProgress.on('change', (latest) => {
      scrollProgressRef.current = latest;

      const idx = HERO_SPOTLIGHTS.findIndex(
        (m) => latest >= m.range[0] + 0.04 && latest <= m.range[3] - 0.04
      );
      setActiveModelIndex(idx === -1 ? null : idx);
    });
  }, [smoothProgress]);

  // BluePocket Global logo starts DEAD CENTER (0vh) and moves DOWN to bottom (36vh) after first scroll, staying there
  const logoY = useTransform(smoothProgress, [0, 0.14, 1], ['0vh', '36vh', '36vh']);
  const logoScale = useTransform(smoothProgress, [0, 0.14, 1], [1, 0.72, 0.72]);

  // Opening subtitle & scroll hint fade out cleanly once logo moves down
  const introExtrasOpacity = useTransform(smoothProgress, [0, 0.08], [1, 0]);

  const activeSpec =
    activeModelIndex !== null ? HERO_SPOTLIGHTS[activeModelIndex] : null;

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative h-[380vh] bg-gradient-to-b from-[#EDF4FF] via-white to-[#EDF4FF]/60"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Subtle Background Grid & Aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-pocket-grid opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-gradient-to-br from-[#2B9DF4]/15 via-[#175DC8]/10 to-transparent blur-3xl"
        />

        {/* Full-Viewport 3D GLB Product Stage (lazy-loaded so hero text & logo paint instantly) */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          <Suspense fallback={null}>
            <ThreeProductStage scrollProgressRef={scrollProgressRef} />
          </Suspense>
        </div>

        {/* BluePocket Global Logo: Starts Dead Center -> Moves Down & Stays at Bottom */}
        <motion.div
          style={{ y: logoY, scale: logoScale }}
          className="absolute inset-0 z-20 pointer-events-none flex flex-col items-center justify-center px-4 text-center"
        >
          <div className="pointer-events-auto bg-white/80 backdrop-blur-md px-7 py-5 rounded-3xl border border-[#175DC8]/15 shadow-[0_18px_50px_rgba(18,36,61,0.08)]">
            <BrandLogo layout="stacked" theme="light" showTagline />
          </div>

          <motion.div
            style={{ opacity: introExtrasOpacity }}
            className="pointer-events-auto mt-5 flex flex-col items-center"
          >
            <h1 className="font-display font-bold text-xl sm:text-2xl text-[#12243D]">
              {COMPANY_INFO.heroHeadline}
            </h1>
            <p className="mt-1 font-display font-semibold text-xs sm:text-sm text-[#175DC8]">
              {COMPANY_INFO.heroSubline}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#products"
                className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#175DC8] text-white font-display font-semibold text-xs sm:text-sm shadow-md hover:bg-[#11479B] transition-all"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-[#12243D] border border-[#12243D]/15 font-display font-semibold text-xs sm:text-sm hover:border-[#175DC8]/40 transition-all cursor-pointer"
              >
                <span>Request a Quote</span>
              </button>
            </div>
            <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#12243D]/55 animate-bounce">
              <ChevronDown className="w-4 h-4 text-[#175DC8]" />
              <span>Scroll to spin products</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Active Product Spotlight Label (Top-Center when a 3D model is spinning in center) */}
        <div className="absolute top-24 inset-x-0 z-30 flex justify-center px-4 pointer-events-none">
          <AnimatePresence mode="wait">
            {activeSpec && (
              <motion.div
                key={activeSpec.id}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
                className="pointer-events-auto text-center bg-white/90 backdrop-blur-md px-6 py-3 rounded-2xl border border-[#175DC8]/15 shadow-lg max-w-md"
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#175DC8]">
                  {activeSpec.category}
                </span>
                <h2 className="font-display font-bold text-lg sm:text-xl text-[#12243D]">
                  {activeSpec.title}
                </h2>
                <p className="text-xs text-[#12243D]/70 mt-0.5">{activeSpec.tagline}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Skip / Progress Pill */}
        <div className="absolute bottom-5 right-5 sm:right-8 z-30">
          <a
            href="#products"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#12243D]/85 backdrop-blur-md text-white text-xs font-bold hover:bg-[#175DC8] transition-colors shadow-md"
          >
            <span>Skip to Products</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
