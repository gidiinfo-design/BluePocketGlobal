import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Smartphone,
  Monitor,
  Briefcase,
  Gift,
  Home,
  Layers,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { PRODUCT_LINES, ProductLine } from '../data/brandData';

interface ProductsSectionProps {
  onOpenQuote: (defaultCategory?: string) => void;
}

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  'mobile-accessories': <Smartphone className="w-5 h-5" />,
  'it-peripherals': <Monitor className="w-5 h-5" />,
  'bags-travel': <Briefcase className="w-5 h-5" />,
  'corporate-gifting': <Gift className="w-5 h-5" />,
  'home-essentials': <Home className="w-5 h-5" />,
  'oem-private-label': <Layers className="w-5 h-5" />,
};

export const ProductsSection: React.FC<ProductsSectionProps> = ({ onOpenQuote }) => {
  const [selectedId, setSelectedId] = useState<string>(PRODUCT_LINES[0].id);
  const activeProduct: ProductLine =
    PRODUCT_LINES.find((p) => p.id === selectedId) ?? PRODUCT_LINES[0];

  return (
    <section id="products" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#175DC8] mb-3">
            Brand Applications &amp; Offerings
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-tight text-[#12243D]">
            Six practical product divisions, one dependable standard.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#12243D]/70 leading-relaxed">
            Explore our core categories across consumer electronics, workspace essentials,
            travel carry, corporate gifting, and private-label manufacturing.
          </p>
        </motion.div>

        {/* Interactive Category Selector Pills */}
        <div
          role="tablist"
          aria-label="Product divisions"
          className="mt-10 flex flex-wrap gap-2.5"
        >
          {PRODUCT_LINES.map((line) => {
            const isSelected = line.id === selectedId;
            return (
              <button
                key={line.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(line.id)}
                className={`relative inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? 'text-white'
                    : 'bg-[#EDF4FF]/80 text-[#12243D] hover:bg-[#DCEAFF]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="product-tab-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#175DC8] shadow-md -z-10"
                  />
                )}
                <span className={isSelected ? 'text-white' : 'text-[#175DC8]'}>
                  {CATEGORY_ICONS[line.id]}
                </span>
                <span>{line.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Division Detail Panel */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProduct.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl bg-[#EDF4FF]/70 border border-[#175DC8]/15 p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-[#175DC8] text-xs font-bold border border-[#175DC8]/15">
                  {CATEGORY_ICONS[activeProduct.id]}
                  <span>{activeProduct.badge}</span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#12243D]">
                    {activeProduct.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#175DC8] mt-1">
                    {activeProduct.shortLabel}
                  </p>
                </div>
                <p className="text-base text-[#12243D]/80 leading-relaxed">
                  {activeProduct.description}
                </p>

                <ul className="grid sm:grid-cols-2 gap-3 pt-1">
                  {activeProduct.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#12243D]/85"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#175DC8] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenQuote(activeProduct.name)}
                    className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#175DC8] text-white font-display font-semibold text-sm shadow-md hover:bg-[#11479B] transition-all cursor-pointer"
                  >
                    <span>Request Quote for {activeProduct.name}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>

              {/* Product Photo, Specs & Use Cases Card */}
              <div className="lg:col-span-5 bg-white rounded-2xl p-5 sm:p-6 shadow-[0_12px_36px_rgba(18,36,61,0.06)] border border-[#175DC8]/10 space-y-5">
                <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#EDF4FF] border border-[#175DC8]/10">
                  <img
                    src={activeProduct.image}
                    alt={activeProduct.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>

                {activeProduct.specs && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#12243D]/50 mb-3">
                      Key Specifications
                    </h4>
                    <div className="grid grid-cols-3 gap-2.5">
                      {activeProduct.specs.map((spec) => (
                        <div
                          key={spec.label}
                          className="rounded-xl bg-[#EDF4FF]/70 p-3 text-center border border-[#175DC8]/10"
                        >
                          <div className="font-display font-bold text-xs sm:text-sm text-[#175DC8]">
                            {spec.value}
                          </div>
                          <div className="text-[11px] font-semibold text-[#12243D]/65 mt-0.5">
                            {spec.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-[#12243D]/50 mb-3">
                    Ideal Environments
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProduct.useCases.map((useCase) => (
                      <span
                        key={useCase}
                        className="px-3 py-1.5 rounded-full bg-[#12243D] text-white text-xs font-semibold"
                      >
                        {useCase}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* All 6 Categories Quick Grid */}
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PRODUCT_LINES.map((line, idx) => {
            const isActive = line.id === selectedId;
            return (
              <motion.button
                key={line.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                onClick={() => setSelectedId(line.id)}
                className={`text-left group rounded-2xl p-5 border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-white border-[#175DC8] shadow-[0_12px_30px_rgba(23,93,200,0.12)]'
                    : 'bg-white border-[#12243D]/10 hover:border-[#175DC8]/40 hover:shadow-md'
                }`}
              >
                <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#EDF4FF] mb-4 border border-[#175DC8]/10">
                  <img
                    src={line.image}
                    alt={line.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                      isActive
                        ? 'bg-[#175DC8] text-white'
                        : 'bg-[#EDF4FF] text-[#175DC8] group-hover:bg-[#175DC8] group-hover:text-white'
                    }`}
                  >
                    {CATEGORY_ICONS[line.id]}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#175DC8]">
                    {line.badge}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-[#12243D]">
                  {line.name}
                </h3>
                <p className="text-sm text-[#12243D]/65 mt-1">{line.shortLabel}</p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
