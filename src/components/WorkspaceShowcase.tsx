import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Droplets, Sparkles, Maximize2, ArrowRight } from 'lucide-react';

interface WorkspaceShowcaseProps {
  onOpenQuote: (defaultCategory?: string) => void;
}

const WORKSPACE_SIZES = [
  { name: 'Classic', dims: '68.6 × 45 cm', note: 'Compact everyday desks' },
  { name: 'Executive', dims: '85 × 45 cm', note: 'Full keyboard & dual-monitor setups' },
  { name: 'Mouse Pad', dims: '23 × 23 cm', note: 'Precision portable surface' },
];

export const WorkspaceShowcase: React.FC<WorkspaceShowcaseProps> = ({ onOpenQuote }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [comparePercent, setComparePercent] = useState(55);
  const [selectedSize, setSelectedSize] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadVideo(true);
          if (videoRef.current && videoRef.current.paused) {
            videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
          }
        }
      },
      { rootMargin: '300px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const togglePlayback = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="workspace"
      className="py-20 sm:py-28 bg-[#12243D] text-white relative overflow-hidden"
    >
      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#175DC8]/20 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#2B9DF4] mb-3">
              Featured Line · Workspace Collection
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-tight">
              A better surface. A better workspace.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#EDF4FF]/75 leading-relaxed">
              Protect against everyday spills, stains, and scratches with our dual-sided
              reversible vegan leather desk pad protectors—engineered for effortless cleaning
              and smooth mouse movement.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenQuote('IT Peripherals')}
            className="self-start lg:self-auto inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#175DC8] text-white font-display font-semibold text-sm hover:bg-[#2B9DF4] transition-colors cursor-pointer"
          >
            <span>Order or Customize Desk Pads</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Commercial Reel Video Player */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-between rounded-3xl bg-[#0C192C] border border-white/10 overflow-hidden shadow-2xl"
          >
            <div className="relative aspect-video bg-black">
              <video
                ref={videoRef}
                src={shouldLoadVideo ? '/assets/bluepocket-workspace-reel.mp4' : undefined}
                preload="none"
                muted
                loop
                playsInline
                aria-label="BluePocket Global Workspace Collection product showcase video"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={togglePlayback}
                aria-label={isPlaying ? 'Pause showcase video' : 'Play showcase video'}
                className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#12243D]/85 backdrop-blur-md text-white text-xs font-bold border border-white/20 hover:bg-[#175DC8] transition-colors cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause Reel' : 'Play Reel'}</span>
              </button>
            </div>

            <div className="p-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#EDF4FF]/80">
                <span className="inline-flex items-center gap-1.5">
                  <Droplets className="w-4 h-4 text-[#2B9DF4]" /> Water Resistant
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#2B9DF4]" /> Dual-Sided Reversible
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Maximize2 className="w-4 h-4 text-[#2B9DF4]" /> Refined Stitching
                </span>
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#2B9DF4]">
                100% Made in India
              </span>
            </div>
          </motion.div>

          {/* Interactive Before/After & Size Spec Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 rounded-3xl bg-white/5 border border-white/10 p-6 sm:p-7 flex flex-col justify-between gap-6"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-widest text-[#2B9DF4]">
                  Interactive Comparison
                </span>
                <span className="text-xs text-[#EDF4FF]/70">Drag slider</span>
              </div>

              {/* Before / After Visual */}
              <div className="relative h-44 rounded-2xl overflow-hidden border border-white/15 select-none">
                {/* After Layer (Protected Desk) */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#9C572B] to-[#743D1B] p-5 flex flex-col justify-between">
                  <span className="self-end px-2.5 py-1 rounded-full bg-[#12243D]/80 text-white text-[11px] font-bold">
                    After · BluePocket Pad
                  </span>
                  <div>
                    <div className="font-display font-bold text-base text-white">
                      Organized &amp; Spill-Protected
                    </div>
                    <div className="text-xs text-white/80">
                      Smooth mouse glide · Easy wipe clean
                    </div>
                  </div>
                </div>

                {/* Before Layer (Cluttered / Unprotected) */}
                <div
                  style={{ width: `${comparePercent}%` }}
                  className="absolute inset-y-0 left-0 overflow-hidden bg-gradient-to-br from-[#2B3340] to-[#1A2029] border-r-2 border-[#2B9DF4]"
                >
                  <div className="w-72 sm:w-80 h-full p-5 flex flex-col justify-between">
                    <span className="self-start px-2.5 py-1 rounded-full bg-red-500/20 text-red-200 text-[11px] font-bold border border-red-400/30">
                      Before · Exposed Desk
                    </span>
                    <div>
                      <div className="font-display font-bold text-base text-white/90">
                        Spills, Stains &amp; Scratches
                      </div>
                      <div className="text-xs text-white/60">
                        Everyday wear on bare wood or glass
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <label htmlFor="workspace-compare-slider" className="sr-only">
                Before and after desk protection comparison slider
              </label>
              <input
                id="workspace-compare-slider"
                type="range"
                min={10}
                max={90}
                value={comparePercent}
                onChange={(e) => setComparePercent(Number(e.target.value))}
                className="w-full mt-3 accent-[#2B9DF4] cursor-pointer"
              />
            </div>

            {/* Dimensions Selector */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#EDF4FF]/60 mb-3">
                Available Dimensions
              </h3>
              <div className="space-y-2">
                {WORKSPACE_SIZES.map((size, idx) => {
                  const active = idx === selectedSize;
                  return (
                    <button
                      key={size.name}
                      type="button"
                      onClick={() => setSelectedSize(idx)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-[#175DC8] border-[#2B9DF4] text-white'
                          : 'bg-white/5 border-white/10 text-[#EDF4FF]/80 hover:bg-white/10'
                      }`}
                    >
                      <div>
                        <span className="font-display font-bold text-sm">{size.name}</span>
                        <span className="block text-xs opacity-75">{size.note}</span>
                      </div>
                      <span className="font-display font-bold text-sm">{size.dims}</span>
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
