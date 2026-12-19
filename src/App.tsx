import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProductsSection } from './components/ProductsSection';
import { WorkspaceShowcase } from './components/WorkspaceShowcase';
import { OemSection } from './components/OemSection';
import { PricingSection } from './components/PricingSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';

export const App: React.FC = () => {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteCategory, setQuoteCategory] = useState<string | undefined>(undefined);

  const handleOpenQuote = (defaultCategory?: string) => {
    setQuoteCategory(defaultCategory);
    setQuoteOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#12243D]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#175DC8] focus:text-white focus:font-semibold"
        >
          Skip to main content
        </a>

        <Navbar onOpenQuote={handleOpenQuote} />

        <main id="main-content" className="flex-1">
          <HeroSection onOpenQuote={handleOpenQuote} />
          <ProductsSection onOpenQuote={handleOpenQuote} />
          <WorkspaceShowcase onOpenQuote={handleOpenQuote} />
          <OemSection onOpenQuote={handleOpenQuote} />
          <PricingSection onOpenQuote={handleOpenQuote} />
          <ContactSection />
        </main>

        <Footer />

        <QuoteModal
          isOpen={quoteOpen}
          defaultCategory={quoteCategory}
          onClose={() => setQuoteOpen(false)}
        />
      </div>
    </MotionConfig>
  );
};

export default App;
