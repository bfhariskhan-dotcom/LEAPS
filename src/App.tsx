/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Layout } from './components/Layout';
import { PageRoute } from './data/leapsData';
import { HomePage } from './pages/HomePage';
import { ProgrammesPage } from './pages/ProgrammesPage';
import { AboutPage } from './pages/AboutPage';
import { ImpactPage } from './pages/ImpactPage';
import { DonatePage } from './pages/DonatePage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage, TermsConditionsPage } from './pages/LegalPages';
import { EASE_OUT_EXPO } from './components/MotionPrimitives';

const HASH_TO_PAGE: Record<string, PageRoute> = {
  '#home': 'home',
  '#programmes': 'programmes',
  '#about': 'about',
  '#impact': 'impact',
  '#donate': 'donate',
  '#contact': 'contact',
  '#privacy-policy': 'privacy',
  '#terms-and-conditions': 'terms',
};

const PAGE_TO_HASH: Record<PageRoute, string> = {
  home: '#home',
  programmes: '#programmes',
  about: '#about',
  impact: '#impact',
  donate: '#donate',
  contact: '#contact',
  privacy: '#privacy-policy',
  terms: '#terms-and-conditions',
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => {
    const hash = window.location.hash;
    return HASH_TO_PAGE[hash] || 'home';
  });
  const [selectedCauseId, setSelectedCauseId] = useState<string | undefined>(undefined);

  useEffect(() => {
    const onHashChange = () => {
      const route = HASH_TO_PAGE[window.location.hash];
      if (route) {
        setCurrentPage(route);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (page: PageRoute, sectionId?: string) => {
    setCurrentPage(page);
    const targetHash = PAGE_TO_HASH[page];
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }

    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectCauseAndDonate = (causeId: string) => {
    setSelectedCauseId(causeId);
    navigate('donate');
  };

  return (
    <Layout currentPage={currentPage} onNavigate={navigate}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
        >
          {currentPage === 'home' && (
            <HomePage
              onNavigate={navigate}
              onSelectCauseAndDonate={handleSelectCauseAndDonate}
            />
          )}
          {currentPage === 'programmes' && (
            <ProgrammesPage
              onNavigate={navigate}
              onSelectCauseAndDonate={handleSelectCauseAndDonate}
            />
          )}
          {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
          {currentPage === 'impact' && (
            <ImpactPage
              onNavigate={navigate}
              onSelectCauseAndDonate={handleSelectCauseAndDonate}
            />
          )}
          {currentPage === 'donate' && <DonatePage initialCauseId={selectedCauseId} />}
          {currentPage === 'contact' && <ContactPage />}
          {currentPage === 'privacy' && <PrivacyPolicyPage onNavigate={navigate} />}
          {currentPage === 'terms' && <TermsConditionsPage onNavigate={navigate} />}
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}
