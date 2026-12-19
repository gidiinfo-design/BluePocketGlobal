import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Award, Sparkles } from 'lucide-react';
import { COMPANY_INFO, OEM_STAGES } from '../data/brandData';

interface OemSectionProps {
  onOpenQuote: (defaultCategory?: string) => void;
}

export const OemSection: React.FC<OemSectionProps> = ({ onOpenQuote }) => {
  const [customBrand, setCustomBrand] = useState('YOUR BRAND');

  return (
    <>
      {/* OEM & Private Label Section */}
      <section id="oem" className="py-20 sm:py-28 bg-[#EDF4FF]/55">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6 space-y-6"
            >
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#175DC8]">
                OEM &amp; Private Label Solutions
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-tight text-[#12243D]">
                Your Brand. Our Craftsmanship.
              </h2>
              <p className="text-base sm:text-lg text-[#12243D]/75 leading-relaxed">
                {COMPANY_INFO.secondaryTagline} Partner with BluePocket Global for
                custom dual-side branding, bespoke corporate gifting, and private-label
                product development—backed by dependable supply and 100% Made in India
                manufacturing for our flagship workspace lines.
              </p>

              {/* 4-Stage Pipeline */}
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                {OEM_STAGES.map((stage) => (
                  <div
                    key={stage.step}
                    className="rounded-2xl bg-white p-5 border border-[#175DC8]/10 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <span className="font-display font-bold text-xs text-[#175DC8] tracking-widest">
                      STEP {stage.step}
                    </span>
                    <h3 className="font-display font-bold text-base text-[#12243D] mt-1">
                      {stage.title}
                    </h3>
                    <p className="text-sm text-[#12243D]/70 mt-1.5 leading-relaxed">
                      {stage.detail}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Live Custom Branding Embossing Preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <div className="rounded-3xl bg-white p-6 sm:p-8 shadow-[0_20px_50px_rgba(18,36,61,0.08)] border border-[#175DC8]/15 space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#175DC8]">
                      Interactive Preview
                    </span>
                    <h3 className="font-display font-bold text-xl text-[#12243D]">
                      Custom Dual-Side Branding
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EDF4FF] text-[#175DC8] text-xs font-bold">
                    <Sparkles className="w-3.5 h-3.5" /> Live Emboss
                  </span>
                </div>

                {/* Vegan Leather Swatch */}
                <div className="relative h-56 rounded-2xl bg-gradient-to-br from-[#B56936] via-[#9D5627] to-[#7A3F19] p-4 shadow-inner overflow-hidden flex items-center justify-center">
                  <div className="w-full h-full rounded-xl border-2 border-dashed border-[#E8BA92]/55 flex flex-col items-center justify-center px-6 text-center">
                    <span
                      className="font-display font-extrabold text-2xl sm:text-3xl tracking-[0.14em] uppercase text-[#5A2D10] select-none"
                      style={{
                        textShadow:
                          '0 1px 0 rgba(255, 224, 194, 0.35), 0 -1px 1px rgba(45, 20, 5, 0.65)',
                      }}
                    >
                      {customBrand.trim() || 'YOUR BRAND'}
                    </span>
                    <span className="mt-2 text-[11px] font-bold uppercase tracking-[0.25em] text-white/70">
                      Precision Debossed Finish
                    </span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="custom-brand-input"
                    className="block text-xs font-bold uppercase tracking-wider text-[#12243D]/70 mb-2"
                  >
                    Preview your brand name on vegan leather
                  </label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      id="custom-brand-input"
                      type="text"
                      maxLength={22}
                      value={customBrand}
                      onChange={(e) => setCustomBrand(e.target.value)}
                      placeholder="Enter your brand name"
                      className="flex-1 px-4 py-3 rounded-xl border border-[#12243D]/15 bg-[#EDF4FF]/40 text-[#12243D] font-semibold text-sm focus:bg-white transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => onOpenQuote('OEM & Private Label')}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#175DC8] text-white font-display font-semibold text-sm hover:bg-[#11479B] transition-colors cursor-pointer"
                    >
                      <span>Start OEM Project</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About & Leadership Section */}
      <section id="about" className="py-20 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="rounded-3xl bg-gradient-to-br from-[#12243D] to-[#175DC8] text-white p-8 sm:p-12 grid lg:grid-cols-12 gap-8 items-center shadow-xl"
          >
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#2B9DF4]">
                <Award className="w-4 h-4" /> About BluePocket Global
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl leading-snug">
                Built on practical design, honest quality, and enduring partnerships.
              </h2>
              <p className="text-sm sm:text-base text-[#EDF4FF]/85 leading-relaxed max-w-2xl">
                Headquartered in New Delhi, India, BluePocket Global brings together
                consumer-ready everyday essentials and agile B2B supply. Whether you are
                sourcing reliable mobile accessories, outfitting modern offices, or
                launching a private-label line, we deliver products people genuinely enjoy
                using every day.
              </p>
            </div>

            <div className="lg:col-span-4 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/15 space-y-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#2B9DF4]">
                  Leadership
                </div>
                <div className="font-display font-bold text-xl mt-1">
                  {COMPANY_INFO.founder.name}
                </div>
                <div className="text-sm text-[#EDF4FF]/80">
                  {COMPANY_INFO.founder.role}
                </div>
              </div>
              <div className="pt-3 border-t border-white/15 flex items-start gap-2.5 text-sm text-[#EDF4FF]/85">
                <MapPin className="w-4 h-4 text-[#2B9DF4] shrink-0 mt-0.5" />
                <span>
                  {COMPANY_INFO.contact.addressLine1}
                  <br />
                  {COMPANY_INFO.contact.addressLine2}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};
