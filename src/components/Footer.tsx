import React from 'react';
import { BrandLogo } from './BrandLogo';
import { COMPANY_INFO, PRODUCT_LINES } from '../data/brandData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#12243D] text-white pt-16 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-5 space-y-4">
            <BrandLogo layout="horizontal" theme="dark" showTagline />
            <p className="text-sm text-[#EDF4FF]/70 max-w-sm leading-relaxed pt-2">
              {COMPANY_INFO.heroSubline}. Crafted for everyday reliability across
              consumer electronics, workspace gear, corporate gifting, and OEM supply.
            </p>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display font-bold text-xs uppercase tracking-[0.2em] text-[#2B9DF4]">
              Product Divisions
            </h3>
            <ul className="space-y-2 text-sm text-[#EDF4FF]/75">
              {PRODUCT_LINES.map((line) => (
                <li key={line.id}>
                  <a
                    href="#products"
                    className="hover:text-white transition-colors"
                  >
                    {line.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h3 className="font-display font-bold text-xs uppercase tracking-[0.2em] text-[#2B9DF4]">
              Headquarters &amp; Contact
            </h3>
            <div className="space-y-2 text-sm text-[#EDF4FF]/75">
              <p className="font-semibold text-white">
                {COMPANY_INFO.founder.name} — {COMPANY_INFO.founder.role}
              </p>
              <p>
                {COMPANY_INFO.contact.addressLine1}
                <br />
                {COMPANY_INFO.contact.addressLine2}
              </p>
              <p>
                <a
                  href={COMPANY_INFO.contact.phoneHref}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.contact.phone}
                </a>
                {' · '}
                <a
                  href={COMPANY_INFO.contact.emailHref}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.contact.email}
                </a>
              </p>
              <p>
                <a
                  href={COMPANY_INFO.contact.websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2B9DF4] hover:underline"
                >
                  {COMPANY_INFO.contact.website}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EDF4FF]/55">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.</p>
          <p>{COMPANY_INFO.tagline} · {COMPANY_INFO.secondaryTagline}</p>
        </div>
      </div>
    </footer>
  );
};
