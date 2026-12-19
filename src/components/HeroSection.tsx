import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  MotionValue,
} from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY_INFO } from '../data/brandData';

interface HeroSectionProps {
  onOpenQuote: (defaultCategory?: string) => void;
}

interface ChoreographyProduct {
  id: string;
  title: string;
  category: string;
  tagline: string;
  image: string;
  alt: string;
  /** Corner resting position in % relative to center */
  cornerX: string;
  cornerY: string;
  exitX: string;
  exitY: string;
  /** Scroll range [start, centerIn, centerOut, end] */
  range: [number, number, number, number];
}

const CHOREOGRAPHY_PRODUCTS: ChoreographyProduct[] = [
  {
    id: 'gan-charger',
    title: '67W GaN Fast Charger',
    category: 'Mobile Accessories',
    tagline: 'PD Fast Charging · Multi-Device Compatible · Compact & Safe',
    image: '/assets/products/gan-charger.jpg',
    alt: 'BluePocket Global 67W GaN Fast Charger and retail box',
    cornerX: '-36vw',
    cornerY: '-24vh',
    exitX: '42vw',
    exitY: '-30vh',
    range: [0.16, 0.27, 0.36, 0.46],
  },
  {
    id: 'desk-mat',
    title: 'Workspace Desk Mat',
    category: 'IT Peripherals',
    tagline: 'Reversible Vegan Leather · Water Resistant · Smooth Mouse Glide',
    image: '/assets/products/desk-mat.jpg',
    alt: 'BluePocket Global navy vegan leather desk mat with laptop and mouse',
    cornerX: '36vw',
    cornerY: '-24vh',
    exitX: '-42vw',
    exitY: '26vh',
    range: [0.43, 0.54, 0.63, 0.73],
  },
  {
    id: 'backpack',
    title: 'Commuter Laptop Pack',
    category: 'Bags & Travel',
    tagline: 'Padded Tech Bay · Smart Pocket Organization · Custom Branding Ready',
    image: '/assets/products/backpack.jpg',
    alt: 'BluePocket Global structured navy commuter backpack',
    cornerX: '34vw',
    cornerY: '22vh',
    exitX: '-40vw',
    exitY: '-24vh',
    range: [0.70, 0.80, 0.89, 0.98],
  },
];

interface ProductChoreoItemProps {
  product: ChoreographyProduct;
  progress: MotionValue<number>;
  onOpenQuote: (defaultCategory?: string) => void;
}

const ProductChoreoItem: React.FC<ProductChoreoItemProps> = ({
  product,
  progress,
  onOpenQuote,
}) => {
  const [start, centerIn, centerOut, end] = product.range;

  // Position: rests in corner from 0..start, glides to 0,0 at centerIn..centerOut, exits to exitX/Y by end
  const x = useTransform(
    progress,
    [0, start, centerIn, centerOut, end],
    [product.cornerX, product.cornerX, '0vw', '0vw', product.exitX]
  );
  const y = useTransform(
    progress,
    [0, start, centerIn, centerOut, end],
    [product.cornerY, product.cornerY, '0vh', '0vh', product.exitY]
  );

  // Scale: smaller in corner, hero-sized in center, shrinks on exit
  const scale = useTransform(
    progress,
    [0, start, centerIn, centerOut, end],
    [0.44, 0.44, 1.04, 1.04, 0.4]
  );

  // Smooth 360-degree spin as it enters from its corner, settles at 360, spins out to 540
  const rotate = useTransform(
    progress,
    [0, start, centerIn, centerOut, end],
    [-12, -12, 360, 360, 540]
  );

  // Opacity: visible in corners at opening, bright in spotlight, fades on exit
  const opacity = useTransform(
    progress,
    [0, 0.12, start, centerIn, centerOut, end],
    [0.92, 0.35, 0.85, 1, 1, 0]
  );

  // Caption opacity: only shown when product is in center spotlight
  const captionOpacity = useTransform(
    progress,
    [start, centerIn, centerOut, end],
    [0, 1, 1, 0]
  );
  const captionY = useTransform(
    progress,
    [start, centerIn, centerOut, end],
    [24, 0, 0, -20]
  );

  return (
    <motion.div
      style={{ x, y, opacity }}
      className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4"
    >
      <motion.div
        style={{ scale, rotate }}
        className="pointer-events-auto relative rounded-3xl bg-white p-3 sm:p-4 shadow-[0_28px_70px_rgba(18,36,61,0.22)] border border-[#175DC8]/15"
      >
        <div className="w-56 h-44 sm:w-80 sm:h-60 rounded-2xl overflow-hidden bg-[#EDF4FF]">
          <img
            src={product.image}
            alt={product.alt}
            className="w-full h-full object-cover"
          />
        </div>
      </motion.div>

      <motion.div
        style={{ opacity: captionOpacity, y: captionY }}
        className="pointer-events-auto mt-6 text-center max-w-lg bg-white/90 backdrop-blur-md px-6 py-4 rounded-2xl border border-[#175DC8]/15 shadow-lg"
      >
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#175DC8]">
          {product.category}
        </span>
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#12243D] mt-1">
          {product.title}
        </h2>
        <p className="text-xs sm:text-sm text-[#12243D]/75 mt-1.5">
          {product.tagline}
        </p>
        <button
          type="button"
          onClick={() => onOpenQuote(product.category)}
          className="mt-3 inline-flex items-center gap-1.5 text-xs font-display font-bold text-[#175DC8] hover:underline cursor-pointer"
        >
          <span>Enquire about {product.title}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </motion.div>
    </motion.div>
  );
};

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenQuote }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 22,
    restDelta: 0.001,
  });

  // Opening center brand card fades out smoothly as product 1 enters
  const heroBrandOpacity = useTransform(smoothProgress, [0, 0.14, 0.22], [1, 1, 0]);
  const heroBrandScale = useTransform(smoothProgress, [0, 0.22], [1, 0.88]);
  const heroBrandY = useTransform(smoothProgress, [0, 0.22], [0, -30]);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative h-[340vh] bg-gradient-to-b from-[#EDF4FF] via-white to-[#EDF4FF]/50"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Subtle Background Grid & Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-pocket-grid opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute w-[560px] h-[560px] rounded-full bg-gradient-to-br from-[#2B9DF4]/15 via-[#175DC8]/10 to-transparent blur-3xl"
        />

        {/* Opening BluePocket Global Brand Block (Bottom-Left Corner) */}
        <motion.div
          style={{
            opacity: heroBrandOpacity,
            scale: heroBrandScale,
            y: heroBrandY,
          }}
          className="absolute bottom-14 sm:bottom-16 left-5 sm:left-10 lg:left-14 z-20 max-w-lg text-left flex flex-col items-start"
        >
          <div className="mb-3">
            <BrandLogo layout="horizontal" theme="light" showTagline />
          </div>

          <h1 className="font-display font-bold text-2xl sm:text-4xl lg:text-[42px] leading-[1.12] tracking-tight text-[#12243D]">
            {COMPANY_INFO.heroHeadline}
          </h1>

          <p className="mt-2 font-display font-semibold text-xs sm:text-sm tracking-wide text-[#175DC8]">
            {COMPANY_INFO.heroSubline}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href="#products"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#175DC8] text-white font-display font-semibold text-xs sm:text-sm shadow-[0_10px_28px_rgba(23,93,200,0.3)] hover:bg-[#11479B] transition-all"
            >
              <span>Explore Products</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#12243D] border border-[#12243D]/15 font-display font-semibold text-xs sm:text-sm hover:border-[#175DC8]/40 hover:bg-[#EDF4FF]/60 transition-all cursor-pointer"
            >
              <span>Request a Quote</span>
            </button>
          </div>

          <div className="mt-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#12243D]/55 animate-bounce">
            <ChevronDown className="w-4 h-4 text-[#175DC8]" />
            <span>Scroll to preview products</span>
          </div>
        </motion.div>

        {/* Three Products Resting in Corners -> Spinning Through Center on Scroll */}
        <div className="relative z-10 w-full h-full">
          {CHOREOGRAPHY_PRODUCTS.map((product) => (
            <ProductChoreoItem
              key={product.id}
              product={product}
              progress={smoothProgress}
              onOpenQuote={onOpenQuote}
            />
          ))}
        </div>

        {/* Bottom-Right Scroll Choreography Indicator */}
        <div className="absolute bottom-5 right-5 sm:right-8 z-30 pointer-events-none">
          <div className="pointer-events-auto inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/85 backdrop-blur-md border border-[#175DC8]/15 shadow-sm text-[11px] font-bold text-[#12243D]/70">
            <span>01 · 67W GaN</span>
            <span className="text-[#175DC8]/40">•</span>
            <span>02 · Desk Mat</span>
            <span className="text-[#175DC8]/40">•</span>
            <span>03 · Backpack</span>
            <a
              href="#products"
              className="ml-2 px-2.5 py-0.5 rounded-full bg-[#175DC8] text-white hover:bg-[#11479B] transition-colors"
            >
              Skip
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
