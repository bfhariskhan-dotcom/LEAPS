/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Layout } from './components/Layout';
import { PageRoute } from './data/leapsData';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { InsightsPage } from './pages/InsightsPage';
import { DonatePage } from './pages/DonatePage';
import { ContactPage } from './pages/ContactPage';
import { WorkWithUsPage } from './pages/WorkWithUsPage';
import { PrivacyPolicyPage, TermsConditionsPage } from './pages/LegalPages';
import { EASE_OUT_EXPO } from './components/MotionPrimitives';

const HASH_TO_PAGE: Record<string, PageRoute> = {
  '#home': 'home',
  '#about': 'about',
  '#services': 'services',
  '#programmes': 'services',
  '#insights': 'insights',
  '#impact': 'insights',
  '#work-with-us': 'careers',
  '#vacancies': 'careers',
  '#contact': 'contact',
  '#donate': 'donate',
  '#privacy-policy': 'privacy',
  '#terms-and-conditions': 'terms',
};

const PAGE_TO_HASH: Record<PageRoute, string> = {
  home: '#home',
  about: '#about',
  services: '#services',
  insights: '#insights',
  careers: '#work-with-us',
  contact: '#contact',
  donate: '#donate',
  privacy: '#privacy-policy',
  terms: '#terms-and-conditions',
};

const SEO_META: Record<PageRoute, { title: string; description: string }> = {
  home: {
    title: 'LEAPS Pakistan – Institutional Consulting, Compliance & Strategy',
    description:
      'We help institutions grow, comply, and deliver across Pakistan. Strategy, regulatory compliance, educator development, green schools, and safeguarding.',
  },
  about: {
    title: 'About LEAPS – Leadership, Committees & Story | Peshawar',
    description:
      'Meet LEAPS (Learning Exchange & Partners Services) in Peshawar: Dr. Nasir Azam, Atal Rehman Sahibzada, our 7-member Advisory Committee, 3-member Technical Committee, and core values.',
  },
  services: {
    title: 'Consulting Services – LEAPS Pakistan',
    description:
      'Explore LEAPS six consulting streams: Institutional Setup, Regulatory & PPP Compliance, Language Exchange, HR & Executive Coaching, Green Schools, and Safeguarding.',
  },
  insights: {
    title: 'Insights & Selected Work – LEAPS Pakistan',
    description:
      'Read LEAPS case studies, HEC/regulatory policy briefings, executive endorsements, field gallery, philanthropic endowments, and consulting FAQs.',
  },
  careers: {
    title: 'Work With Us & Vacancies – LEAPS Pakistan',
    description:
      'Explore current job openings, consultant roster calls, and research internships at Learning Exchange & Partners Services (LEAPS), Peshawar.',
  },
  contact: {
    title: 'Contact & Book Consultation – LEAPS Peshawar',
    description:
      'Schedule a consultation with LEAPS Pakistan via WhatsApp (0324-9835152 / 0332-5521018), email (info@leaps.edu.pk), or visit Hayatabad, Peshawar.',
  },
  donate: {
    title: 'Endowments & Donate – LEAPS Pakistan (IBAN, JazzCash, Easypaisa)',
    description:
      'Support girls scholarships, autism & CBT child care, and green schools via official LEAPS Bank Transfer (IBAN PK87KHYB0166003009121624), JazzCash, or Easypaisa.',
  },
  privacy: {
    title: 'Privacy Policy – LEAPS Pakistan',
    description:
      'Read the institutional privacy, client confidentiality, and child safeguarding policy of LEAPS, Peshawar.',
  },
  terms: {
    title: 'Terms & Conditions – LEAPS Pakistan',
    description:
      'Review the terms and conditions governing consulting engagements, institutional partnerships, and endowment pledges with LEAPS Pakistan.',
  },
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => {
    const hash = window.location.hash;
    return HASH_TO_PAGE[hash] || 'home';
  });
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);
  const [selectedCauseId, setSelectedCauseId] = useState<string | undefined>(undefined);
  const [selectedContactService, setSelectedContactService] = useState<string | undefined>(
    undefined
  );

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

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    navigate('services');
  };

  const handleBookService = (serviceTitle: string) => {
    setSelectedContactService(serviceTitle);
    navigate('contact');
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
              onSelectService={handleSelectService}
            />
          )}
          {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
          {currentPage === 'services' && (
            <ServicesPage
              initialServiceId={selectedServiceId}
              onNavigate={navigate}
              onBookService={handleBookService}
            />
          )}
          {currentPage === 'insights' && (
            <InsightsPage
              onNavigate={navigate}
              onSelectCauseAndDonate={handleSelectCauseAndDonate}
            />
          )}
          {currentPage === 'careers' && <WorkWithUsPage />}
          {currentPage === 'donate' && <DonatePage initialCauseId={selectedCauseId} />}
          {currentPage === 'contact' && (
            <ContactPage initialServiceTitle={selectedContactService} />
          )}
          {currentPage === 'privacy' && <PrivacyPolicyPage onNavigate={navigate} />}
          {currentPage === 'terms' && <TermsConditionsPage onNavigate={navigate} />}
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}
