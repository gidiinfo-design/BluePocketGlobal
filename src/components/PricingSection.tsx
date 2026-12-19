import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowUpRight, Package, Building2, Layers } from 'lucide-react';
import { PRODUCT_LINES } from '../data/brandData';

interface PricingSectionProps {
  onOpenQuote: (defaultCategory?: string) => void;
}

const PRICING_TIERS = [
  {
    id: 'direct',
    name: 'Direct & Sample Orders',
    badge: 'Single Units & Pilots',
    priceLabel: 'Request Rate Card',
    sublabel: 'Per-unit pricing by product & size',
    icon: <Package className="w-5 h-5" />,
    featured: false,
    description:
      'Ideal for individual workspace upgrades, product evaluation, and pre-bulk quality sampling.',
    includes: [
      '67W GaN Fast Charger & Mobile Accessories',
      'Workspace Desk Pads (Classic 68.6×45 cm, Executive 85×45 cm, Mouse Pad 23×23 cm)',
      'Structured Commuter Laptop Backpacks',
      'Direct dispatch from New Delhi, India',
    ],
    cta: 'Request Product Pricing',
    quoteCategory: 'Mobile Accessories',
  },
  {
    id: 'corporate',
    name: 'Corporate Gifting & Bulk',
    badge: 'Most Popular for Teams',
    priceLabel: 'Custom Volume Pricing',
    sublabel: 'Tailored by kit items & order quantity',
    icon: <Building2 className="w-5 h-5" />,
    featured: true,
    description:
      'Curated multi-product onboarding kits, client gifts, and event merchandise with custom branding.',
    includes: [
      'Curated combinations across Chargers, Desk Mats & Bags',
      'Custom debossed logo or dual-side branding',
      'Color-matched bespoke gift box packaging',
      'Dedicated bulk fulfillment & Pan-India delivery',
    ],
    cta: 'Get Bulk & Gifting Quote',
    quoteCategory: 'Corporate Gifting',
  },
  {
    id: 'oem',
    name: 'OEM & Private Label',
    badge: 'From Concept to Commerce',
    priceLabel: 'Project-Based Quote',
    sublabel: 'Tooling, branding & recurring supply',
    icon: <Layers className="w-5 h-5" />,
    featured: false,
    description:
      'End-to-end product development, custom specifications, and private-label manufacturing.',
    includes: [
      '100% Made in India flagship workspace lines',
      'Custom dimensions, materials & dual-side colorways',
      'Retail-ready packaging & barcoding support',
      'Consistent QA and scheduled commercial supply',
    ],
    cta: 'Start OEM Consultation',
    quoteCategory: 'OEM & Private Label',
  },
];

export const PricingSection: React.FC<PricingSectionProps> = ({ onOpenQuote }) => {
  const [selectedLine, setSelectedLine] = useState(PRODUCT_LINES[0].name);

  return (
    <section id="pricing" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#175DC8] mb-3">
              Pricing &amp; Ordering Options
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-tight text-[#12243D]">
              Flexible commercial terms for every order size.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#12243D]/70 leading-relaxed">
              Because our catalogue spans retail units, custom corporate kits, and
              private-label production, pricing is tailored to your selected product
              line, customization, and volume.
            </p>
          </div>

          {/* Quick Product Line Selector for Instant Quote */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 bg-[#EDF4FF]/80 p-2 rounded-2xl border border-[#175DC8]/15">
            <label htmlFor="pricing-line-select" className="sr-only">
              Select product division for quote
            </label>
            <select
              id="pricing-line-select"
              value={selectedLine}
              onChange={(e) => setSelectedLine(e.target.value)}
              className="px-4 py-2.5 rounded-xl bg-white text-sm font-semibold text-[#12243D] border border-[#175DC8]/15"
            >
              {PRODUCT_LINES.map((line) => (
                <option key={line.id} value={line.name}>
                  {line.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => onOpenQuote(selectedLine)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#175DC8] text-white font-display font-semibold text-sm hover:bg-[#11479B] transition-colors cursor-pointer"
            >
              <span>Get Rate Card</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier, idx) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`rounded-3xl p-7 sm:p-8 flex flex-col justify-between border transition-shadow ${
                tier.featured
                  ? 'bg-[#12243D] text-white border-[#175DC8] shadow-[0_24px_60px_rgba(18,36,61,0.18)]'
                  : 'bg-[#EDF4FF]/45 text-[#12243D] border-[#175DC8]/15 hover:shadow-lg'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center ${
                      tier.featured
                        ? 'bg-[#175DC8] text-white'
                        : 'bg-white text-[#175DC8] border border-[#175DC8]/15'
                    }`}
                  >
                    {tier.icon}
                  </span>
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                      tier.featured
                        ? 'bg-[#2B9DF4]/20 text-[#2B9DF4] border border-[#2B9DF4]/30'
                        : 'bg-white text-[#175DC8] border border-[#175DC8]/15'
                    }`}
                  >
                    {tier.badge}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl sm:text-2xl">
                  {tier.name}
                </h3>

                <div className="mt-4 pb-4 border-b border-current/10">
                  <div
                    className={`font-display font-bold text-2xl ${
                      tier.featured ? 'text-[#2B9DF4]' : 'text-[#175DC8]'
                    }`}
                  >
                    {tier.priceLabel}
                  </div>
                  <div
                    className={`text-xs font-semibold mt-1 ${
                      tier.featured ? 'text-[#EDF4FF]/70' : 'text-[#12243D]/60'
                    }`}
                  >
                    {tier.sublabel}
                  </div>
                </div>

                <p
                  className={`mt-4 text-sm leading-relaxed ${
                    tier.featured ? 'text-[#EDF4FF]/80' : 'text-[#12243D]/75'
                  }`}
                >
                  {tier.description}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {tier.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          tier.featured ? 'text-[#2B9DF4]' : 'text-[#175DC8]'
                        }`}
                      />
                      <span className={tier.featured ? 'text-[#EDF4FF]/90' : 'text-[#12243D]/85'}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onOpenQuote(tier.quoteCategory)}
                className={`mt-8 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-display font-semibold text-sm transition-all cursor-pointer ${
                  tier.featured
                    ? 'bg-[#175DC8] text-white hover:bg-[#2B9DF4]'
                    : 'bg-[#175DC8] text-white hover:bg-[#11479B]'
                }`}
              >
                <span>{tier.cta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
