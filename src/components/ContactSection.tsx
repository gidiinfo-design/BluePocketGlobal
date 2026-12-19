import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Globe, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO, PRODUCT_LINES } from '../data/brandData';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [category, setCategory] = useState(PRODUCT_LINES[0].name);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email address, and inquiry details.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`BluePocket Global Inquiry — ${category}`);
    const body = encodeURIComponent(
      `Name: ${name}\nCompany: ${company || 'N/A'}\nEmail: ${email}\nCategory: ${category}\n\nMessage:\n${message}`
    );
    return `mailto:${COMPANY_INFO.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#EDF4FF]/65">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl mb-12"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#175DC8] mb-3">
            Contact &amp; Inquiries
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-tight text-[#12243D]">
            Ready to build or source with BluePocket Global?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#12243D]/70">
            Reach out directly for wholesale pricing, corporate gifting kits, or OEM
            and private-label manufacturing.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details Card */}
          <div className="lg:col-span-5 rounded-3xl bg-white p-7 sm:p-8 border border-[#175DC8]/15 shadow-[0_14px_40px_rgba(18,36,61,0.06)] space-y-6">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#175DC8]">
                Direct Contact
              </div>
              <h3 className="font-display font-bold text-2xl text-[#12243D] mt-1">
                {COMPANY_INFO.founder.name}
              </h3>
              <p className="text-sm font-semibold text-[#12243D]/65">
                {COMPANY_INFO.founder.role} · {COMPANY_INFO.name}
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <a
                href={COMPANY_INFO.contact.phoneHref}
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-[#EDF4FF]/60 hover:bg-[#EDF4FF] transition-colors group"
              >
                <span className="w-10 h-10 rounded-xl bg-[#175DC8] text-white flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#12243D]/55">
                    Phone
                  </span>
                  <span className="font-display font-semibold text-sm text-[#12243D] group-hover:text-[#175DC8]">
                    {COMPANY_INFO.contact.phone}
                  </span>
                </div>
              </a>

              <a
                href={COMPANY_INFO.contact.emailHref}
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-[#EDF4FF]/60 hover:bg-[#EDF4FF] transition-colors group"
              >
                <span className="w-10 h-10 rounded-xl bg-[#175DC8] text-white flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#12243D]/55">
                    Email
                  </span>
                  <span className="font-display font-semibold text-sm text-[#12243D] group-hover:text-[#175DC8]">
                    {COMPANY_INFO.contact.email}
                  </span>
                </div>
              </a>

              <a
                href={COMPANY_INFO.contact.websiteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-[#EDF4FF]/60 hover:bg-[#EDF4FF] transition-colors group"
              >
                <span className="w-10 h-10 rounded-xl bg-[#175DC8] text-white flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#12243D]/55">
                    Website
                  </span>
                  <span className="font-display font-semibold text-sm text-[#12243D] group-hover:text-[#175DC8]">
                    {COMPANY_INFO.contact.website}
                  </span>
                </div>
              </a>

              <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-[#EDF4FF]/60">
                <span className="w-10 h-10 rounded-xl bg-[#12243D] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#12243D]/55">
                    Office Address
                  </span>
                  <span className="text-sm font-semibold text-[#12243D] leading-snug block mt-0.5">
                    {COMPANY_INFO.contact.addressLine1}
                    <br />
                    {COMPANY_INFO.contact.addressLine2}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Inline Quote Form */}
          <div className="lg:col-span-7 rounded-3xl bg-white p-7 sm:p-9 border border-[#175DC8]/15 shadow-[0_14px_40px_rgba(18,36,61,0.06)]">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#EDF4FF] text-[#175DC8] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display font-bold text-2xl text-[#12243D]">
                  Inquiry Ready to Send
                </h3>
                <p className="text-sm sm:text-base text-[#12243D]/75 max-w-md mx-auto">
                  Thank you, <span className="font-bold">{name}</span>. Your inquiry for{' '}
                  <span className="font-bold text-[#175DC8]">{category}</span> has been
                  prepared. Click below to open it in your email client or submit another
                  request.
                </p>
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#175DC8] text-white font-display font-semibold text-sm hover:bg-[#11479B] transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Open in Email Client</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="px-6 py-3 rounded-full border border-[#12243D]/15 text-sm font-semibold text-[#12243D] hover:bg-[#EDF4FF] transition-colors cursor-pointer"
                  >
                    New Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <h3 className="font-display font-bold text-xl text-[#12243D]">
                  Request a Quote
                </h3>

                {error && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-semibold"
                  >
                    {error}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold uppercase tracking-wider text-[#12243D]/70 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl border border-[#12243D]/15 bg-[#EDF4FF]/35 text-sm font-semibold text-[#12243D] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold uppercase tracking-wider text-[#12243D]/70 mb-1.5"
                    >
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-xl border border-[#12243D]/15 bg-[#EDF4FF]/35 text-sm font-semibold text-[#12243D] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-bold uppercase tracking-wider text-[#12243D]/70 mb-1.5"
                    >
                      Company / Organization
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company name (optional)"
                      className="w-full px-4 py-3 rounded-xl border border-[#12243D]/15 bg-[#EDF4FF]/35 text-sm font-semibold text-[#12243D] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-category"
                      className="block text-xs font-bold uppercase tracking-wider text-[#12243D]/70 mb-1.5"
                    >
                      Product Division
                    </label>
                    <select
                      id="contact-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-[#12243D]/15 bg-[#EDF4FF]/35 text-sm font-semibold text-[#12243D] focus:bg-white"
                    >
                      {PRODUCT_LINES.map((line) => (
                        <option key={line.id} value={line.name}>
                          {line.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold uppercase tracking-wider text-[#12243D]/70 mb-1.5"
                  >
                    Project or Order Details *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about the products, quantities, or custom branding you need..."
                    className="w-full px-4 py-3 rounded-xl border border-[#12243D]/15 bg-[#EDF4FF]/35 text-sm font-semibold text-[#12243D] focus:bg-white resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#175DC8] text-white font-display font-semibold text-sm shadow-md hover:bg-[#11479B] active:scale-[0.99] transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Quote Request</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
