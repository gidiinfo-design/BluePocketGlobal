import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle2, Mail } from 'lucide-react';
import { COMPANY_INFO, PRODUCT_LINES } from '../data/brandData';

interface QuoteModalProps {
  isOpen: boolean;
  defaultCategory?: string;
  onClose: () => void;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  defaultCategory,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(defaultCategory || PRODUCT_LINES[0].name);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (defaultCategory) {
      setCategory(defaultCategory);
    }
  }, [defaultCategory]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Please enter your name and email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSent(true);
  };

  const resetAndClose = () => {
    setSent(false);
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-[#12243D]/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#175DC8]/15"
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close quote modal"
              className="absolute top-5 right-5 p-2 rounded-full bg-[#EDF4FF] text-[#12243D] hover:bg-[#DCEAFF] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {sent ? (
              <div className="py-6 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#EDF4FF] text-[#175DC8] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3
                  id="quote-modal-title"
                  className="font-display font-bold text-2xl text-[#12243D]"
                >
                  Quote Request Ready
                </h3>
                <p className="text-sm text-[#12243D]/75">
                  Thank you, <span className="font-bold">{name}</span>. Open your email
                  client to send this directly to{' '}
                  <span className="font-bold text-[#175DC8]">
                    {COMPANY_INFO.contact.email}
                  </span>
                  .
                </p>
                <div className="pt-2 flex justify-center gap-3">
                  <a
                    href={`mailto:${COMPANY_INFO.contact.email}?subject=${encodeURIComponent(
                      `Quote Request: ${category}`
                    )}&body=${encodeURIComponent(
                      `Name: ${name}\nEmail: ${email}\nDivision: ${category}\nNotes: ${notes}`
                    )}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#175DC8] text-white font-display font-semibold text-sm hover:bg-[#11479B]"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send via Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="px-5 py-3 rounded-full border border-[#12243D]/15 text-sm font-semibold text-[#12243D] cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#175DC8]">
                    {COMPANY_INFO.name}
                  </span>
                  <h3
                    id="quote-modal-title"
                    className="font-display font-bold text-2xl text-[#12243D] mt-0.5"
                  >
                    Enquire Now
                  </h3>
                  <p className="text-sm text-[#12243D]/65 mt-1">
                    Tell us what you are looking for and our team will respond promptly.
                  </p>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold"
                  >
                    {error}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="modal-name"
                    className="block text-xs font-bold uppercase tracking-wider text-[#12243D]/70 mb-1"
                  >
                    Name *
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#12243D]/15 bg-[#EDF4FF]/35 text-sm font-semibold text-[#12243D] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-email"
                    className="block text-xs font-bold uppercase tracking-wider text-[#12243D]/70 mb-1"
                  >
                    Email *
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#12243D]/15 bg-[#EDF4FF]/35 text-sm font-semibold text-[#12243D] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-category"
                    className="block text-xs font-bold uppercase tracking-wider text-[#12243D]/70 mb-1"
                  >
                    Product Division
                  </label>
                  <select
                    id="modal-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#12243D]/15 bg-[#EDF4FF]/35 text-sm font-semibold text-[#12243D] focus:bg-white"
                  >
                    {PRODUCT_LINES.map((line) => (
                      <option key={line.id} value={line.name}>
                        {line.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="modal-notes"
                    className="block text-xs font-bold uppercase tracking-wider text-[#12243D]/70 mb-1"
                  >
                    Requirements
                  </label>
                  <textarea
                    id="modal-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Estimated quantity, customization, or timeline..."
                    className="w-full px-4 py-2.5 rounded-xl border border-[#12243D]/15 bg-[#EDF4FF]/35 text-sm font-semibold text-[#12243D] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#175DC8] text-white font-display font-semibold text-sm shadow-md hover:bg-[#11479B] transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Continue to Send</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
