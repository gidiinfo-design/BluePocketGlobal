import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  AnimatePresence,
} from 'framer-motion';
import {
  ArrowRight,
  Zap,
  ShieldCheck,
  RefreshCw,
  Droplets,
  Layers,
  Sparkles,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/brandData';
import { PocketIcon } from './BrandLogo';

interface HeroSectionProps {
  onOpenQuote: (defaultCategory?: string) => void;
}

type ShowcaseItem = 'charger' | 'deskpad' | 'backpack';

const SHOWCASE_TABS: { id: ShowcaseItem; label: string; tag: string }[] = [
  { id: 'charger', label: '67W GaN Charger', tag: 'Mobile Power' },
  { id: 'deskpad', label: 'Reversible Desk Pad', tag: 'Workspace' },
  { id: 'backpack', label: 'Commuter Pack', tag: 'Bags & Travel' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenQuote }) => {
  const [activeItem, setActiveItem] = useState<ShowcaseItem>('charger');
  const [deskPadFlipped, setDeskPadFlipped] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 180,
    damping: 22,
  });

  const { scrollY } = useScroll();
  const parallaxAura = useTransform(scrollY, [0, 500], [0, 80]);
  const parallaxGrid = useTransform(scrollY, [0, 500], [0, -40]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 bg-gradient-to-b from-[#EDF4FF]/80 via-white to-white"
    >
      {/* Layered Parallax Background */}
      <motion.div
        style={{ y: parallaxGrid }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-pocket-grid opacity-70"
      />
      <motion.div
        style={{ y: parallaxAura }}
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] w-[540px] h-[540px] rounded-full bg-gradient-to-br from-[#2B9DF4]/20 via-[#175DC8]/15 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-8%] w-[380px] h-[380px] rounded-full bg-[#EDF4FF] blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-[#175DC8]/15 shadow-sm"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2B9DF4] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#175DC8]" />
              </span>
              <span className="text-xs font-bold tracking-wide uppercase text-[#175DC8]">
                {COMPANY_INFO.tagline}
              </span>
              <span className="text-xs text-[#12243D]/40">•</span>
              <span className="text-xs font-semibold text-[#12243D]/70">
                New Delhi, India
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold text-4xl sm:text-5xl lg:text-[56px] leading-[1.1] tracking-tight text-[#12243D]"
            >
              Everyday Essentials{' '}
              <span className="relative inline-block text-[#175DC8]">
                for a Better Life.
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="origin-left absolute -bottom-1.5 left-0 right-0 h-1.5 rounded-full bg-[#2B9DF4]/40"
                />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-semibold text-sm sm:text-base tracking-wide text-[#175DC8]"
            >
              {COMPANY_INFO.heroSubline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-[#12243D]/75 leading-relaxed max-w-xl"
            >
              From 67W GaN fast charging and reversible vegan leather desk mats to
              structured travel gear and turnkey OEM manufacturing—BluePocket Global
              delivers practical, reliable essentials from concept to commerce.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <a
                href="#products"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#175DC8] text-white font-display font-semibold text-sm sm:text-base shadow-[0_10px_28px_rgba(23,93,200,0.3)] hover:bg-[#11479B] hover:shadow-[0_14px_34px_rgba(23,93,200,0.4)] active:scale-[0.98] transition-all"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#12243D] border border-[#12243D]/15 font-display font-semibold text-sm sm:text-base hover:border-[#175DC8]/40 hover:bg-[#EDF4FF]/60 active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>Request a Quote</span>
              </button>
            </motion.div>

            {/* Brand Tone Pillars */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="pt-4 border-t border-[#12243D]/10 flex flex-wrap items-center gap-2"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-[#12243D]/45 mr-1">
                Brand Tone:
              </span>
              {COMPANY_INFO.brandTone.map((tone) => (
                <span
                  key={tone}
                  className="px-2.5 py-1 rounded-full bg-[#EDF4FF] text-[#175DC8] text-xs font-semibold"
                >
                  {tone}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right Interactive 3D Product Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div
              ref={stageRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              className="perspective-1200 relative rounded-3xl bg-gradient-to-br from-[#12243D] via-[#17335A] to-[#175DC8] p-6 sm:p-8 shadow-[0_24px_64px_rgba(18,36,61,0.22)] border border-white/15 overflow-hidden"
            >
              {/* Subtle dashed pocket-stitch frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-2xl border border-dashed border-white/20"
              />

              {/* Stage Header */}
              <div className="relative z-10 flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <PocketIcon className="w-7 h-7" variant="white" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#EDF4FF]/80">
                    Interactive Product Preview
                  </span>
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/10 text-white border border-white/15">
                  Move cursor to tilt
                </span>
              </div>

              {/* 3D Tilting Canvas */}
              <motion.div
                style={{ rotateX, rotateY }}
                className="preserve-3d relative z-10 min-h-[300px] sm:min-h-[340px] flex items-center justify-center py-4"
              >
                <AnimatePresence mode="wait">
                  {activeItem === 'charger' && (
                    <motion.div
                      key="charger"
                      initial={{ opacity: 0, y: 18, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -18, scale: 0.94 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="w-full flex flex-col items-center"
                    >
                      {/* 3D GaN Charger Illustration */}
                      <div className="relative flex items-center justify-center">
                        <div className="absolute w-48 h-48 rounded-full bg-[#2B9DF4]/30 blur-2xl animate-pulse" />
                        <svg
                          viewBox="0 0 260 220"
                          className="w-60 h-52 drop-shadow-[0_20px_30px_rgba(0,0,0,0.45)]"
                          role="img"
                          aria-label="BluePocket Global 67W GaN Fast Charger"
                        >
                          {/* Prongs */}
                          <rect x="64" y="65" width="24" height="10" rx="3" fill="#CBD5E1" />
                          <rect x="64" y="95" width="24" height="10" rx="3" fill="#CBD5E1" />
                          {/* Charger Body 3D */}
                          <path
                            d="M84 44C84 36.268 90.268 30 98 30H176C183.732 30 190 36.268 190 44V162C190 169.732 183.732 176 176 176H98C90.268 176 84 169.732 84 162V44Z"
                            fill="#F8FAFC"
                          />
                          {/* Side depth face */}
                          <path
                            d="M176 30H194C201.732 30 208 36.268 208 44V156C208 163.732 201.732 170 194 170L176 176V30Z"
                            fill="#E2E8F0"
                          />
                          {/* Blue Accent Band */}
                          <path
                            d="M84 134C115 124 155 124 190 134V162C190 169.732 183.732 176 176 176H98C90.268 176 84 169.732 84 162V134Z"
                            fill="#175DC8"
                          />
                          {/* Branding on Charger */}
                          <text
                            x="137"
                            y="74"
                            textAnchor="middle"
                            fill="#175DC8"
                            fontSize="13"
                            fontWeight="700"
                            fontFamily="Poppins, sans-serif"
                          >
                            BluePocket
                          </text>
                          <text
                            x="137"
                            y="88"
                            textAnchor="middle"
                            fill="#12243D"
                            fontSize="7"
                            fontWeight="600"
                            letterSpacing="2.5"
                            fontFamily="Poppins, sans-serif"
                          >
                            GLOBAL
                          </text>
                          {/* 67W Badge */}
                          <rect x="111" y="98" width="52" height="22" rx="6" fill="#175DC8" />
                          <text
                            x="137"
                            y="113"
                            textAnchor="middle"
                            fill="#FFFFFF"
                            fontSize="11"
                            fontWeight="700"
                            fontFamily="Poppins, sans-serif"
                          >
                            67W GaN
                          </text>
                          {/* Dual USB-C Ports on side */}
                          <rect x="188" y="64" width="12" height="24" rx="4" fill="#12243D" />
                          <rect x="191" y="68" width="6" height="16" rx="2" fill="#2B9DF4" />
                          <rect x="188" y="102" width="12" height="24" rx="4" fill="#12243D" />
                          <rect x="191" y="106" width="6" height="16" rx="2" fill="#2B9DF4" />
                        </svg>
                      </div>

                      <div className="mt-2 flex flex-wrap justify-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold border border-white/15">
                          <Zap className="w-3.5 h-3.5 text-[#2B9DF4]" /> PD Fast Charging
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold border border-white/15">
                          <Layers className="w-3.5 h-3.5 text-[#2B9DF4]" /> Multi-Device
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold border border-white/15">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#2B9DF4]" /> Compact &amp; Safe
                        </span>
                      </div>
                    </motion.div>
                  )}

                  {activeItem === 'deskpad' && (
                    <motion.div
                      key="deskpad"
                      initial={{ opacity: 0, y: 18, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -18, scale: 0.94 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="w-full flex flex-col items-center"
                    >
                      {/* Interactive Reversible 3D Desk Pad */}
                      <motion.div
                        animate={{ rotateX: deskPadFlipped ? 180 : 0 }}
                        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                        className="relative w-72 sm:w-80 h-44 rounded-2xl shadow-[0_24px_40px_rgba(0,0,0,0.45)] cursor-pointer"
                        onClick={() => setDeskPadFlipped((f) => !f)}
                        title="Click to flip reversible desk pad"
                      >
                        <div
                          className={`w-full h-full rounded-2xl p-4 flex flex-col justify-between transition-colors duration-500 border-2 ${
                            deskPadFlipped
                              ? 'bg-gradient-to-br from-[#12243D] to-[#1C3557] border-[#2B9DF4]/40'
                              : 'bg-gradient-to-br from-[#B56936] to-[#8C4B22] border-[#E7B68A]/50'
                          }`}
                        >
                          <div className="w-full h-full rounded-xl border border-dashed border-white/35 p-3 flex flex-col justify-between">
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-bold uppercase tracking-widest text-white/85">
                                {deskPadFlipped ? 'Side B · Midnight Navy' : 'Side A · Saddle Tan'}
                              </span>
                              <Droplets className="w-4 h-4 text-white/80" />
                            </div>
                            <div className="flex items-end justify-between">
                              <span className="font-display font-bold text-white/90 text-sm">
                                BluePocket Workspace
                              </span>
                              <span className="text-[10px] font-semibold text-white/75">
                                68.6 × 45 cm
                              </span>
                            </div>
                          </div>
                        </div>
                      </motion.div>

                      <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setDeskPadFlipped((f) => !f)}
                          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2B9DF4] text-white text-xs font-bold shadow-md hover:bg-[#1E88E5] transition-colors cursor-pointer"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>Flip Surface ({deskPadFlipped ? 'Navy' : 'Tan'})</span>
                        </button>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 text-white text-xs font-semibold border border-white/15">
                          Reversible Vegan Leather
                        </span>
                      </div>
                    </motion.div>
                  )}

                  {activeItem === 'backpack' && (
                    <motion.div
                      key="backpack"
                      initial={{ opacity: 0, y: 18, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -18, scale: 0.94 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="w-full flex flex-col items-center"
                    >
                      <svg
                        viewBox="0 0 240 220"
                        className="w-56 h-52 drop-shadow-[0_22px_32px_rgba(0,0,0,0.48)]"
                        role="img"
                        aria-label="BluePocket Global Commuter Laptop Backpack"
                      >
                        {/* Top handle */}
                        <path
                          d="M96 36C96 22 144 22 144 36"
                          stroke="#0F1F36"
                          strokeWidth="10"
                          strokeLinecap="round"
                          fill="none"
                        />
                        {/* Main Pack Body */}
                        <rect
                          x="58"
                          y="34"
                          width="124"
                          height="156"
                          rx="32"
                          fill="#1C3557"
                          stroke="#2B9DF4"
                          strokeOpacity="0.3"
                          strokeWidth="2"
                        />
                        {/* Upper Zip Line */}
                        <path d="M64 78H176" stroke="#0E1B2E" strokeWidth="3" />
                        {/* Front Pocket */}
                        <rect
                          x="70"
                          y="92"
                          width="100"
                          height="86"
                          rx="18"
                          fill="#12243D"
                          stroke="#2B9DF4"
                          strokeOpacity="0.25"
                          strokeWidth="1.5"
                        />
                        {/* Pocket Shield Emblem */}
                        <path
                          d="M108 112H132V127C132 132 128 137 120 140C112 137 108 132 108 127V112Z"
                          fill="#175DC8"
                        />
                        <path
                          d="M112 115H128V126C128 130 125 133.5 120 135.5C115 133.5 112 130 112 126V115Z"
                          stroke="#FFFFFF"
                          strokeWidth="1.4"
                          strokeDasharray="2.5 2"
                          fill="none"
                        />
                        <text
                          x="120"
                          y="158"
                          textAnchor="middle"
                          fill="#EDF4FF"
                          fontSize="10"
                          fontWeight="700"
                          fontFamily="Poppins, sans-serif"
                        >
                          BluePocket
                        </text>
                      </svg>
                      <div className="mt-2 flex flex-wrap justify-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold border border-white/15">
                          <Sparkles className="w-3.5 h-3.5 text-[#2B9DF4]" /> Padded Tech Bay
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold border border-white/15">
                          Custom Corporate Ready
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Stage Switcher Tabs */}
              <div
                role="tablist"
                aria-label="Hero product preview switcher"
                className="relative z-10 mt-4 grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-black/25 backdrop-blur-sm border border-white/10"
              >
                {SHOWCASE_TABS.map((tab) => {
                  const selected = activeItem === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveItem(tab.id)}
                      className={`relative px-2 py-2 rounded-xl text-center transition-colors cursor-pointer ${
                        selected ? 'text-[#12243D]' : 'text-white/75 hover:text-white'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="hero-stage-tab"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          className="absolute inset-0 rounded-xl bg-white shadow-sm -z-10"
                        />
                      )}
                      <span className="block text-[10px] font-bold uppercase tracking-wider opacity-70">
                        {tab.tag}
                      </span>
                      <span className="block text-xs font-display font-bold truncate">
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
