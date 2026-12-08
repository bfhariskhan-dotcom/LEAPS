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

const SEO_META: Record<PageRoute, { title: string; description: string }> = {
  home: {
    title: 'LEAPS Pakistan – Education, Mentorship & Donations',
    description:
      'Support LEAPS (Learning Exchange & Partners Services) in Pakistan: girls scholarships, teacher coaching, autism child support, and WASH school projects.',
  },
  about: {
    title: 'About LEAPS – Vision, Mission & Leadership | Peshawar',
    description:
      'Learn about LEAPS (Learning Exchange & Partners Services), Founder Dr. Nasir Azam, Operations Manager Atal Rehman Sahibzada, and our core values.',
  },
  programmes: {
    title: 'Programmes & Services – LEAPS Pakistan',
    description:
      'Explore private school collaboration, teacher development, executive coaching, and child psychology & autism support across Pakistan.',
  },
  impact: {
    title: 'Impact, Future Plans & Gallery – LEAPS Pakistan',
    description:
      'Discover LEAPS future initiatives for girls scholarships, autism child centre, field photography, testimonials, and frequently asked questions.',
  },
  donate: {
    title: 'Donate Now – Support LEAPS Pakistan (IBAN, JazzCash, Easypaisa)',
    description:
      'Make a donation to LEAPS Pakistan via Bank Transfer (IBAN PK87KHYB0166003009121624), JazzCash, or Easypaisa to fund education and child care.',
  },
  contact: {
    title: 'Contact Us – LEAPS Secretariat, Hayatabad, Peshawar',
    description:
      'Partner with LEAPS Pakistan. Reach our Hayatabad, Peshawar office at info@leaps.edu.pk, Leapspakistan@gmail.com, 0324-9835152, or 0332-5521018.',
  },
  privacy: {
    title: 'Privacy Policy – LEAPS Pakistan',
    description:
      'Read the institutional privacy and child safeguarding policy of Learning Exchange & Partners Services (LEAPS), Peshawar.',
  },
  terms: {
    title: 'Terms & Conditions – LEAPS Pakistan',
    description:
      'Review the terms and conditions governing donations, pledges, and school partnerships with LEAPS Pakistan.',
  },
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => {
    const hash = window.location.hash;
    return HASH_TO_PAGE[hash] || 'home';
  });
  const [selectedCauseId, setSelectedCauseId] = useState<string | undefined>(undefined);

  useEffect(() => {
    const meta = SEO_META[currentPage];
    document.title = meta.title;

    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
    const ogTitleTag = document.querySelector('meta[property="og:title"]');
    if (ogTitleTag) {
      ogTitleTag.setAttribute('content', meta.title);
    }
    const ogDescTag = document.querySelector('meta[property="og:description"]');
    if (ogDescTag) {
      ogDescTag.setAttribute('content', meta.description);
    }
  }, [currentPage]);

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
