export type PageRoute =
  | 'home'
  | 'about'
  | 'services'
  | 'insights'
  | 'careers'
  | 'contact'
  | 'donate'
  | 'privacy'
  | 'terms';

export interface CommitteeMember {
  index: string;
  name: string;
  roleNote?: string;
}

export interface VacancyItem {
  id: string;
  title: string;
  category: 'Advisory Roster' | 'Programme Staff' | 'Internships';
  location: string;
  engagementType: string;
  summary: string;
  requirements: string[];
}

export interface DonationCause {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  suggestedAmountsPKR: number[];
  suggestedAmountsUSD: number[];
  impactPerUnitPKR: number;
  impactUnitLabel: string;
  accentColor: 'maroon' | 'sage' | 'gold';
}

export interface ConsultingService {
  id: string;
  index: string;
  label: string;
  title: string;
  shortSummary: string;
  problem: string;
  approach: string;
  deliverables: string[];
  timeline: string;
  subAreas: { name: string; detail: string }[];
  image: { src: string; fallback: string; alt: string };
}

export interface CaseStudy {
  id: string;
  sector: string;
  clientLabel: string;
  problem: string;
  action: string;
  result: string;
  metricHighlight: string;
}

export interface InsightArticle {
  id: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
  keyTakeaways: string[];
}

export const LEAPS_IMAGES = {
  logo: {
    src: '/images/logo.jpg',
    fallback: 'https://i.postimg.cc/nh0FT0fK/logo.jpg',
    alt: 'LEAPS — Learning Exchange & Partners Services official crest',
  },
  // Hero Slide Images (3 unique international/executive visuals)
  intlLecture: {
    src: '/src/assets/images/intl_university_lecture_1796903777096.jpg',
    fallback: '/images/presentation.jpg',
    alt: 'Senior academic and institutional briefing in a university lecture hall',
  },
  intlExecutive: {
    src: '/src/assets/images/intl_executive_coaching_1796903776973.jpg',
    fallback: '/images/presentation.jpg',
    alt: 'Institutional leadership team reviewing strategy and compliance documents at a conference table',
  },
  intlGlobalExchange: {
    src: '/src/assets/images/intl_global_exchange_1796903777496.jpg',
    fallback: '/images/presentation.jpg',
    alt: 'Educators and institutional advisors collaborating in an international policy seminar',
  },
  // Founder / Why LEAPS Visual (1 unique image)
  intlDirectorKeynote: {
    src: '/src/assets/images/intl_director_keynote_1796903775981.jpg',
    fallback: '/images/founder.jpg',
    alt: 'Dr. Nasir Azam leading an institutional keynote address',
  },
  // 6 Core Consulting Stream Images (6 unique images)
  focusedClassroom: {
    src: '/src/assets/images/focused_classroom_lesson_1796903312216.jpg',
    fallback: '/images/presentation.jpg',
    alt: 'Students seated attentively at desks focused on their teacher during classroom observation',
  },
  languageExchange: {
    src: '/src/assets/images/language_cultural_exchange_1796903315887.jpg',
    fallback: '/images/presentation.jpg',
    alt: 'Academic advisors and faculty engaged in a language and articulation seminar circle',
  },
  workplaceSkills: {
    src: '/src/assets/images/workplace_skills_training_1796903316026.jpg',
    fallback: '/images/workshop.jpg',
    alt: 'Professionals and young leaders participating in an organisational skills workshop',
  },
  greenSchools: {
    src: '/src/assets/images/green_schools_climate_1796903314530.jpg',
    fallback: '/images/wash-project.jpg',
    alt: 'Faculty and students implementing green campus sustainability and climate projects',
  },
  researchPolicy: {
    src: '/src/assets/images/research_policy_ppp_1796903314234.jpg',
    fallback: '/images/presentation.jpg',
    alt: 'Policy advisors, principals and researchers reviewing regulatory compliance reports',
  },
  holisticHealth: {
    src: '/src/assets/images/holistic_health_safeguarding_1796903313165.jpg',
    fallback: '/images/wash-project.jpg',
    alt: 'Health and safeguarding specialist conducting a structured school wellbeing briefing',
  },
  // Our Team Images (2 unique images for the 2 lead principals)
  leadershipRoundtable: {
    src: '/src/assets/images/leadership_roundtable_1796733441099.jpg',
    fallback: '/images/presentation.jpg',
    alt: 'Executive consulting principals in a governance roundtable',
  },
  intlOperationsLead: {
    src: '/src/assets/images/intl_operations_lead_1796903776617.jpg',
    fallback: '/images/workshop.jpg',
    alt: 'Operations management team coordinating client delivery and regulatory timelines',
  },
  // Future Endowment / Philanthropic Initiatives (3 unique images)
  girlsScholarship: {
    src: '/src/assets/images/girls_scholarship_future_1796724150039.jpg',
    fallback: '/images/outdoor-activity.jpg',
    alt: 'Female secondary scholar carrying textbooks in a sunlit courtyard',
  },
  autismTherapy: {
    src: '/src/assets/images/child_autism_therapy_1796733441703.jpg',
    fallback: '/images/outdoor-activity.jpg',
    alt: 'Child psychologist guiding developmental speech and CBT care',
  },
  youthCamp: {
    src: '/src/assets/images/youth_study_camp_1796733440337.jpg',
    fallback: '/images/outdoor-activity.jpg',
    alt: 'Students engaged in an outdoor environmental education field workshop',
  },
  // Field Work Gallery Images (4 unique images — zero overlap with sections above)
  artsCulture: {
    src: '/src/assets/images/arts_culture_peace_1796733441123.jpg',
    fallback: '/images/outdoor-activity.jpg',
    alt: 'Community heritage and social cohesion initiative',
  },
  intlGreenCampus: {
    src: '/src/assets/images/intl_green_campus_1796903775587.jpg',
    fallback: '/images/wash-project.jpg',
    alt: 'Modern eco-resilient campus architecture with shaded walkways',
  },
  teacherWorkshop: {
    src: '/src/assets/images/teacher_training_workshop_1796733439216.jpg',
    fallback: '/images/workshop.jpg',
    alt: 'Educators collaborating during a structured faculty development session',
  },
  sustainableWash: {
    src: '/src/assets/images/sustainable_wash_water_1796733438628.jpg',
    fallback: '/images/wash-project.jpg',
    alt: 'Clean drinking water and WASH sanitation station on a partner school campus',
  },
} as const;

export const HERO_SLIDES = [
  {
    id: 'intl-executive',
    tag: 'Institutional Strategy & Compliance',
    caption: 'Practical advisory turning regulatory complexity into operational readiness',
    image: LEAPS_IMAGES.intlExecutive,
  },
  {
    id: 'intl-lecture',
    tag: 'Campus Setup & Academic Governance',
    caption: 'Helping schools, colleges, and healthcare institutes build lasting systems',
    image: LEAPS_IMAGES.intlLecture,
  },
  {
    id: 'intl-exchange',
    tag: 'Cross-Border Partnerships & Exchange',
    caption: 'Connecting Pakistani institutions with international standards and benchmarks',
    image: LEAPS_IMAGES.intlGlobalExchange,
  },
];

export const LEAPS_CONTACT = {
  organisationName: 'Learning Exchange & Partners Services (LEAPS)',
  tagline: 'Small Leaps in Learning, Giant Leaps in Life',
  motto: 'Leap and the net will appear.',
  pillars: [
    { word: 'Learn', note: 'Diagnostic clarity' },
    { word: 'Evolve', note: 'Systemic alignment' },
    { word: 'Achieve', note: 'Compliance & setup' },
    { word: 'Perform', note: 'Capable leadership' },
    { word: 'Succeed', note: 'Measurable delivery' },
  ],
  address: '11/137/F1 Hayatabad, Peshawar, Pakistan',
  emailPrimary: 'Leapspakistan@gmail.com',
  emailOfficial: 'info@leaps.edu.pk',
  domain: 'leaps.edu.pk',
  linkedinUrl: 'https://www.linkedin.com',
  officeHours: 'Monday – Saturday · 9:00 AM – 5:30 PM PKT',
  leaders: [
    {
      name: 'Dr. Nasir Azam',
      role: 'Founding & Managing Director',
      phoneDisplay: '0324-9835152',
      phoneIntl: '923249835152',
      tel: '+923249835152',
    },
    {
      name: 'Atal Rehman Sahibzada',
      role: 'Operations Manager',
      phoneDisplay: '0332-5521018',
      phoneIntl: '923325521018',
      tel: '+923325521018',
    },
  ],
  bankAccount: {
    accountTitle: 'LEAPS',
    accountNumber: '3009121624',
    iban: 'PK87KHYB0166003009121624',
  },
};

export const TRUST_METRICS = [
  { value: '15+', label: 'Years Advisory Experience' },
  { value: '45+', label: 'Institutional Engagements' },
  { value: '60+', label: 'Schools, Colleges & Partners' },
  { value: '12+', label: 'Cities Across Pakistan' },
];

export const CLIENT_SECTORS = [
  'Private Hospital & Nursing Groups (KP)',
  'Higher Education & TNE Institutes',
  'Multi-Campus School Networks',
  'Provincial Public-Private Partnerships (PPP)',
  'Green Campus & Safeguarding Consortia',
];

export const HOW_WE_WORK = [
  {
    step: '01',
    title: 'Listen',
    subtitle: 'Discovery Call',
    detail:
      'We meet leadership to clarify immediate bottlenecks, regulatory timelines, and institutional priorities.',
  },
  {
    step: '02',
    title: 'Diagnose',
    subtitle: 'Audit & Gap Analysis',
    detail:
      'On-site inspection of governance, faculty, compliance files, finances, and campus systems against policy.',
  },
  {
    step: '03',
    title: 'Design',
    subtitle: 'Roadmap & Proposal',
    detail:
      'A clear execution blueprint with milestones, SOPs, accountability owners, and transparent timelines.',
  },
  {
    step: '04',
    title: 'Deliver',
    subtitle: 'Implementation & Follow-Up',
    detail:
      'Hands-on team training, regulatory submissions, and post-launch review until outcomes hold steady.',
  },
];

export const CONSULTING_SERVICES: ConsultingService[] = [
  {
    id: 'school-educator-support',
    index: '01',
    label: 'School & Educator Support',
    title: 'Education & Institutional Setup',
    shortSummary:
      'Turnkey school & college setup, academic governance, classroom evaluation, and faculty capability systems.',
    problem:
      'Institutions often expand campuses or launch new academic departments without standardized SOPs, classroom quality metrics, or trained middle leadership—causing uneven student outcomes and faculty attrition.',
    approach:
      'We audit classroom delivery, build tailored academic calendars and inspection rubrics, and run hands-on Coordination for Leadership and teacher coaching cohorts directly on campus.',
    deliverables: [
      'Complete Institutional Governance & Academic Quality Manual',
      'On-site Classroom Observation & Teacher Appraisal Framework',
      'Department Head & Principal Coaching Cohorts',
      'Curriculum Mapping & Student Assessment Benchmarks',
    ],
    timeline: '6 – 12 Weeks · Campus Audit through Full Implementation',
    subAreas: [
      {
        name: 'Institutional Setup & Governance',
        detail: 'Campus launch checklists, academic policies, and board reporting structures.',
      },
      {
        name: 'Teacher Training & Observation',
        detail: 'In-classroom pedagogy diagnostics, lesson planning, and ongoing mentoring.',
      },
      {
        name: 'Academic Evaluation Systems',
        detail: 'Term-by-term quality audits across partner private and community campuses.',
      },
    ],
    image: LEAPS_IMAGES.focusedClassroom,
  },
  {
    id: 'research-policy-ppp',
    index: '02',
    label: 'Compliance, Research & PPP',
    title: 'Compliance, Regulatory & PPP Advisory',
    shortSummary:
      'HEC/regulatory filings, accreditation readiness, applied policy research, and Public-Private Partnership structuring.',
    problem:
      'Medical colleges, private institutes, and education networks frequently face 6-to-12 month licensing delays due to incomplete regulatory dossiers, shifting HEC criteria, or unstructured PPP proposals.',
    approach:
      'Our policy and regulatory specialists perform an immediate compliance gap audit, compile inspection-ready documentation, and liaise across provincial and national accreditation frameworks.',
    deliverables: [
      'HEC / Regulatory Inspection & Accreditation Dossier',
      'Applied Policy Brief & Institutional Feasibility Study',
      'Public-Private Partnership (PPP) Agreement & Operating Model',
      'Board Readiness Mock Inspection & Gap Closure',
    ],
    timeline: '4 – 8 Weeks · Rapid Compliance & Accreditation Track',
    subAreas: [
      {
        name: 'Regulatory & Accreditation Readiness',
        detail: 'Structured alignment with HEC, health council, and provincial education boards.',
      },
      {
        name: 'Public-Private Partnerships (PPP)',
        detail: 'Contract scoping, risk sharing, and operational governance for joint ventures.',
      },
      {
        name: 'Applied Education & Policy Research',
        detail: 'Baseline institutional studies, retention diagnostics, and board whitepapers.',
      },
    ],
    image: LEAPS_IMAGES.researchPolicy,
  },
  {
    id: 'language-cultural-exchange',
    index: '03',
    label: 'Language & Cultural Exchange',
    title: 'Wise Articulation & Global Exchange',
    shortSummary:
      'Institutional English & academic communication training, cross-border study pathways, and TNE readiness.',
    problem:
      'Graduates and academic staff across capable institutions struggle with executive articulation, academic writing, and international partner readiness—limiting scholarships and foreign collaborations.',
    approach:
      'We deploy our signature Wise Coaching and Articulation curriculum alongside structured international exchange frameworks for faculty and senior learners.',
    deliverables: [
      'Faculty & Leadership Executive Communication Workshops',
      'Student Academic Articulation & Writing Modules',
      'International Partner MOU & Study-Abroad Advising Desk Setup',
      'Cross-Campus Debate, Reading & Cultural Exchange Playbook',
    ],
    timeline: '4 – 10 Weeks · Modular Cohort Delivery',
    subAreas: [
      {
        name: 'Wise Coaching & Articulation',
        detail: 'Executive speaking, critical reasoning, and academic writing precision.',
      },
      {
        name: 'Global Partnerships & Study Pathways',
        detail: 'Structured guidance for international academic linkages and TNE cohorts.',
      },
      {
        name: 'Inter-Campus Cultural Dialogues',
        detail: 'Reading circles, peaceful cohesion forums, and heritage exchanges.',
      },
    ],
    image: LEAPS_IMAGES.languageExchange,
  },
  {
    id: 'workplace-skills-training',
    index: '04',
    label: 'Workplace & Organisational Dev.',
    title: 'HR, Strategy & Executive Coaching',
    shortSummary:
      'Organisational restructuring, HR performance systems, ontological/executive coaching, and workforce readiness.',
    problem:
      'Growing schools, hospitals, and mid-sized enterprises outgrow informal management, leading to unclear job roles, slow decision-making, and burnt-out executives.',
    approach:
      'We align organisational charts with clear KPIs, train operational managers on practical workflows, and provide 1-on-1 ontological, transitional, and executive coaching for senior founders.',
    deliverables: [
      'Organisational Chart, Role Charters & Performance KPI Matrix',
      'Workplace Communication & Digital Workflow Bootcamp',
      '1-on-1 Executive & Transitional Coaching Sessions',
      'Staff Onboarding & Retention Playbook',
    ],
    timeline: '4 – 8 Weeks · Diagnostic & Leadership Alignment',
    subAreas: [
      {
        name: 'HR & Organisational Design',
        detail: 'Role clarity, appraisal cycles, and operational accountability frameworks.',
      },
      {
        name: 'Ontological & Executive Coaching',
        detail: 'Confidential advisory for directors, principals, and healthcare leads.',
      },
      {
        name: 'Workplace & Digital Readiness',
        detail: 'Practical productivity systems and professional communication for staff.',
      },
    ],
    image: LEAPS_IMAGES.workplaceSkills,
  },
  {
    id: 'climate-green-schools',
    index: '05',
    label: 'Climate & Green Schools',
    title: 'Climate Resilience, WASH & Green Systems',
    shortSummary:
      'Green campus retrofits, clean water & WASH infrastructure advisory, climate curriculum, and ESG readiness.',
    problem:
      'Campuses face rising heat stress, unsafe water/sanitation gaps, and growing donor mandates for environmental accountability without practical on-ground engineering or student systems.',
    approach:
      'We combine WASH infrastructure audits, campus tree-and-solar stewardship plans, and practical climate-literacy toolkits tailored for Pakistani schools and community facilities.',
    deliverables: [
      'Campus WASH & Clean Drinking Water Audit Report',
      'Green School Operations & Waste-Reduction SOPs',
      'Climate Education & Eco-Club Curriculum Kit',
      'Donor-Ready ESG & Sustainability Impact Documentation',
    ],
    timeline: '4 – 12 Weeks · Audit, Setup & Verification',
    subAreas: [
      {
        name: 'Clean Water & WASH Infrastructure',
        detail: 'Safe drinking water stations, handwashing blocks, and hygiene routines.',
      },
      {
        name: 'Green Campus Stewardship',
        detail: 'Shade plantation, composting, solar awareness, and energy discipline.',
      },
      {
        name: 'Climate Literacy & Field Camps',
        detail: 'Structured environmental stewardship modules for youth cohorts.',
      },
    ],
    image: LEAPS_IMAGES.greenSchools,
  },
  {
    id: 'health-nutrition-safeguarding',
    index: '06',
    label: 'Health, Nutrition & Safeguarding',
    title: 'Safeguarding, Child Psychology & Care',
    shortSummary:
      'Institutional child protection policies, nutrition frameworks, autism support systems, speech therapy, and CBT.',
    problem:
      'Many schools and care organisations lack formal child safeguarding protocols or neurodiverse support pathways, exposing learners to risk and institutions to reputational and regulatory failure.',
    approach:
      'Our child psychology and safeguarding specialists draft legally sound protection policies, train all staff on dignity-centered care, and set up specialist autism, speech therapy, and CBT referral desks.',
    deliverables: [
      'Board-Approved Child Safeguarding & Protection Policy',
      'Staff Screening, Reporting & Campus Safety Training',
      'Autism, Speech Therapy & CBT Support Protocol',
      'School Nutrition & Preventive Health Guidelines',
    ],
    timeline: '3 – 6 Weeks · Policy Rollout & Staff Certification',
    subAreas: [
      {
        name: 'Child Safeguarding Frameworks',
        detail: 'Auditable protection policies, reporting channels, and parent workshops.',
      },
      {
        name: 'Autism, Speech & CBT Care',
        detail: 'Specialist developmental screening, behavioural guidance, and therapy setup.',
      },
      {
        name: 'Holistic Health & Nutrition',
        detail: 'Campus canteen nutrition standards and preventive student wellbeing.',
      },
    ],
    image: LEAPS_IMAGES.holisticHealth,
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-hospital-kp',
    sector: 'Healthcare & Higher Education Compliance',
    clientLabel: 'Private Hospital & Nursing Group, KP',
    problem:
      'Fragmented faculty records and unaligned curriculum files stalled regulatory licensing for over half a year.',
    action:
      'LEAPS conducted a rapid 10-day gap audit, rebuilt governance SOPs, coached department heads, and compiled an inspection-ready compliance dossier.',
    result: 'Reduced institutional regulatory approval timeline from 6 months to 6 weeks.',
    metricHighlight: '6 Months → 6 Weeks',
  },
  {
    id: 'case-school-network',
    sector: 'Multi-Campus School Turnaround',
    clientLabel: 'Private School Network, Peshawar & Nowshera (14 Campuses)',
    problem:
      'Inconsistent teaching quality and 34% annual teacher turnover were eroding parent trust across branch campuses.',
    action:
      'Deployed standardized classroom observation rubrics, Wise Coaching workshops, and leadership alignment across all 14 campus principals.',
    result: '92% faculty retention achieved with measurable classroom engagement gains in two terms.',
    metricHighlight: '92% Faculty Retention',
  },
  {
    id: 'case-ppp-green',
    sector: 'Safeguarding, WASH & Green Schools',
    clientLabel: 'Provincial PPP & Community School Consortium, KP (18 Schools)',
    problem:
      'Missing child protection protocols and unreliable water/sanitation facilities risked donor audit non-compliance and seasonal dropouts.',
    action:
      'Engineered WASH sanitation upgrades, trained 140+ staff on child safeguarding, and launched campus green stewardship committees.',
    result: '100% safeguarding & WASH compliance verified with steady year-round student attendance.',
    metricHighlight: '100% Audit Compliance',
  },
];

export const WHY_LEAPS = [
  {
    index: '01',
    title: 'Local Understanding + International Standards',
    description:
      'Deep fluency in KP and Pakistani regulatory bodies (HEC, provincial boards, PPP frameworks) paired with global university and executive coaching standards.',
  },
  {
    index: '02',
    title: 'Practical, Not Theoretical',
    description:
      'Zero generic slide decks. We walk classrooms, audit dossiers, write usable SOPs, and coach principals and teams on the floor.',
  },
  {
    index: '03',
    title: 'End-to-End Support',
    description:
      'From day-one gap diagnosis and regulatory submissions through staff training and post-launch follow-up, one senior team stays accountable.',
  },
];

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    id: 'hec-tne-policy-guide',
    category: 'Compliance & Regulatory',
    date: 'Updated 2026',
    readTime: '4 min read',
    title: 'HEC TNE & Institutional Compliance: What Institutes Must Prepare First',
    excerpt:
      'How private colleges, hospital academies, and transnational partners can prevent months of licensing delays before submitting files.',
    paragraphs: [
      'Across Khyber Pakhtunkhwa and wider Pakistan, capable institutes often lose months—sometimes an entire academic intake—not because their faculty lack competence, but because governance records, faculty qualification matrices, and physical facility audits do not mirror HEC and regulatory inspection rubrics.',
      'Before filing for degree-awarding partnerships, Transnational Education (TNE) recognition, or allied health approvals, leadership should run an internal mock inspection. Verified lab ratios, board-minute trails, safeguarding policies, and standardized course files eliminate 80% of regulatory queries on first review.',
    ],
    keyTakeaways: [
      'Run a pre-submission documentation & campus ratio audit at least 8 weeks prior to inspection.',
      'Align faculty contracts, CPD logs, and curriculum handbooks under one centralized governance binder.',
      'Prepare a clear, auditable quality assurance (QEC) feedback cycle rather than ad-hoc templates.',
    ],
  },
  {
    id: 'ppp-execution-kp',
    category: 'Research, Policy & PPP',
    date: 'Policy Brief',
    readTime: '5 min read',
    title: 'Making Public-Private Partnerships (PPP) Work on the Ground in KP',
    excerpt:
      'Lessons from turning provincial education and service-delivery MOUs into measurable campus-level performance.',
    paragraphs: [
      'Public-Private Partnerships fail most often in the gap between signing an MOU and managing daily campus operations. Without clear KPIs, shared risk charters, and local principal empowerment, partnerships revert to bureaucratic friction.',
      'Successful PPP models pair local private operational agility with transparent third-party monitoring—focusing on teacher attendance, student retention, WASH maintenance, and predictable reporting rhythms.',
    ],
    keyTakeaways: [
      'Define measurable quarterly outcome indicators before campus handover.',
      'Invest early in on-site headteacher leadership coaching rather than distant administrative memos.',
      'Build community and parent engagement committees into the formal governance loop.',
    ],
  },
  {
    id: 'green-schools-safeguarding',
    category: 'Sustainability & Safeguarding',
    date: 'Advisory Note',
    readTime: '4 min read',
    title: 'Green Schools, WASH & Safeguarding: Modern Standards for Institutions',
    excerpt:
      'Why climate resilience, clean water infrastructure, and formal child protection protocols are now non-negotiable for credible institutions.',
    paragraphs: [
      'Parents, regulators, and international donors increasingly evaluate schools and youth institutes not only on exam scores, but on whether campuses are physically safe, climate-resilient, and psychologically supportive.',
      'Integrating child safeguarding protocols, clean drinking water and WASH stations, and neurodiverse support pathways (such as speech therapy and CBT access) strengthens institutional trust while protecting every learner.',
    ],
    keyTakeaways: [
      'Every institution needs a signed, staff-trained Child Safeguarding Policy with clear reporting lines.',
      'Routine WASH inspections and shaded green campus planning directly protect summer attendance.',
      'Early developmental and behavioural referrals reduce student dropout and support families.',
    ],
  },
];

export const OUR_TEAM = [
  {
    name: 'Dr. Nasir Azam',
    role: 'Founding & Managing Director',
    bio: 'Leads institutional strategy, HEC/regulatory policy advisory, executive coaching, and cross-sector partnerships across Pakistan.',
    contact: '0324-9835152',
    image: LEAPS_IMAGES.leadershipRoundtable,
  },
  {
    name: 'Atal Rehman Sahibzada',
    role: 'Operations Manager',
    bio: 'Directs multi-campus implementation, client delivery timelines, donor endowments, and field team coordination from Peshawar.',
    contact: '0332-5521018',
    image: LEAPS_IMAGES.intlOperationsLead,
  },
];

export const DIRECTORATES = [
  {
    index: '01',
    title: 'Education, Language & Coaching',
    detail: 'School & Educator Support, Wise Articulation, and Executive Leadership Coaching',
  },
  {
    index: '02',
    title: 'Compliance, Research & PPP',
    detail: 'Regulatory Audits, Policy Advocacy, Strategy & Public-Private Partnerships',
  },
  {
    index: '03',
    title: 'Climate & Green Schools',
    detail: 'Climate Literacy, Campus Greening, Clean Water & WASH Infrastructure',
  },
  {
    index: '04',
    title: 'Health, Nutrition & Safeguarding',
    detail: 'Child Protection Frameworks, Autism Support, Speech Therapy & CBT',
  },
];

export const ADVISORY_COMMITTEE: CommitteeMember[] = [
  { index: '01', name: 'Dr. Zakia Ali', roleNote: 'Advisory Committee Member' },
  { index: '02', name: 'Dr. Babar Shah', roleNote: 'Advisory Committee Member' },
  { index: '03', name: 'Dr. Muhammad Jahanzeb Khan', roleNote: 'Advisory Committee Member' },
  { index: '04', name: 'Ms. Nadia Sajjad', roleNote: 'Advisory Committee Member' },
  { index: '05', name: 'Dr. Shafi Afridi', roleNote: 'Advisory Committee Member' },
  { index: '06', name: 'Sikandar Azam Sahibzada', roleNote: 'Advisory Committee Member' },
  { index: '07', name: 'Ms. Shumaila Zaib Khan', roleNote: 'Advisory Committee Member' },
];

export const TECHNICAL_COMMITTEE: CommitteeMember[] = [
  { index: '01', name: 'Dr. Muhammad Jahanzeb Khan', roleNote: 'Technical Committee Member' },
  { index: '02', name: 'Dr. Waqar', roleNote: 'Technical Committee Member' },
  { index: '03', name: 'Dr. Umar Farooq Sahibzada', roleNote: 'Technical Committee Member' },
];

export const VACANCIES: VacancyItem[] = [
  {
    id: 'educator-support-consultant',
    title: 'Senior Education & School Support Consultant',
    category: 'Advisory Roster',
    location: 'Peshawar & Field Travel (KP / Nationwide)',
    engagementType: 'Roster / Project-Based Consultancy',
    summary:
      'Lead classroom quality audits, curriculum mapping, and Coordination for Leadership training cohorts across private and PPP partner campuses.',
    requirements: [
      'Masters or PhD in Education, Educational Leadership, or Curriculum Studies',
      '5+ years directing school audits, faculty training, or academic QEC systems',
      'Strong command of classroom observation and practical faculty coaching',
    ],
  },
  {
    id: 'regulatory-ppp-advisor',
    title: 'Regulatory Compliance & PPP Specialist',
    category: 'Advisory Roster',
    location: 'Peshawar / Remote Hybrid',
    engagementType: 'Senior Advisory / Contract',
    summary:
      'Prepare accreditation dossiers for colleges, medical/nursing groups, and Public-Private Partnership proposals across Pakistan.',
    requirements: [
      'Demonstrated track record with HEC, health council, or provincial PPP regulatory filings',
      'Experience authoring institutional governance SOPs and policy briefs',
      'High attention to compliance matrices and inspection timelines',
    ],
  },
  {
    id: 'safeguarding-autism-therapist',
    title: 'Child Safeguarding & Developmental Care Specialist (Speech / CBT)',
    category: 'Programme Staff',
    location: 'Hayatabad, Peshawar',
    engagementType: 'Full-Time / Part-Time Clinical & Field Role',
    summary:
      'Support partner school safeguarding rollouts while delivering speech therapy, behavioural support, and CBT for neurodiverse learners.',
    requirements: [
      'MS / BS (Hons) in Clinical Psychology, Speech-Language Pathology, or Special Education',
      'Practical experience with autism care plans, CBT, and parent guidance workshops',
      'Deep commitment to child dignity and safeguarding standards',
    ],
  },
  {
    id: 'green-schools-coordinator',
    title: 'Climate Education & Green Schools Field Coordinator',
    category: 'Programme Staff',
    location: 'Peshawar, Nowshera & Mardan',
    engagementType: 'Full-Time Programme Role',
    summary:
      'Coordinate WASH clean-water installations, green campus plantation projects, and climate literacy workshops across partner schools.',
    requirements: [
      'Degree in Environmental Sciences, Development Studies, or Civil/WASH Systems',
      'Hands-on field coordination with school principals and community committees',
      'Fluent in Urdu, Pashto, and English reporting',
    ],
  },
  {
    id: 'operations-research-fellow',
    title: 'Research, Communications & Operations Intern',
    category: 'Internships',
    location: '11/137/F1 Hayatabad, Peshawar',
    engagementType: '3 – 6 Month Fellowship',
    summary:
      'Assist LEAPS leadership with applied policy briefs, documentation, donor impact coordination, and multi-campus workshop logistics.',
    requirements: [
      'Final-year undergraduate or graduate in Social Sciences, Management, or Education',
      'Strong English & Urdu writing and structured coordination habits',
      'Passion for practical social sector and institutional development',
    ],
  },
];

export const NAME_MEANINGS = [
  {
    term: 'Learning',
    detail:
      'Practical capability building for executives, teachers, and students grounded in real operational needs.',
  },
  {
    term: 'Exchange',
    detail:
      'Cross-institutional benchmarks, language articulation, and shared best practice across regions.',
  },
  {
    term: 'Partners Services',
    detail:
      'End-to-end advisory and delivery alongside schools, hospital groups, NGOs, and public agencies.',
  },
];

export const CORE_VALUES = [
  {
    index: '01',
    title: 'Trust & Verifiable Results',
    description:
      'Measurable institutional outcomes over vague consulting theory.',
  },
  {
    index: '02',
    title: 'Inclusion & Child Safeguarding',
    description:
      'Protecting safety, girls’ access, and neurodiverse learners across every campus.',
  },
  {
    index: '03',
    title: 'Regulatory & Policy Rigor',
    description:
      'Evidence-led compliance bridging local realities with international standards.',
  },
  {
    index: '04',
    title: 'Dignity, Mentorship & Care',
    description:
      'Respectful, long-term partnership with leaders, faculty, and families.',
  },
];

export const FUTURE_PLANS = [
  {
    id: 'girls-scholarships',
    causeId: 'girls-scholarship',
    timeline: 'Philanthropic Endowment · Launching Next Year',
    title: 'Scholarships for Girls',
    description:
      'A dedicated endowment helping deserving girls continue secondary and post-secondary education.',
    image: LEAPS_IMAGES.girlsScholarship,
  },
  {
    id: 'autism-centre',
    causeId: 'autism-centre',
    timeline: 'Specialist Care Initiative · Peshawar',
    title: 'Centre for Children with Autism',
    description:
      'Offering developmental assessment, speech therapy, behavioural therapy, and CBT in a dedicated space.',
    image: LEAPS_IMAGES.autismTherapy,
  },
  {
    id: 'green-schools-plan',
    causeId: 'green-schools',
    timeline: 'Nationwide Expansion · Pakistan',
    title: 'Youth & Green Schools Outreach',
    description:
      'Scaling climate education, WASH facilities, and public-private school collaborations across KP and Pakistan.',
    image: LEAPS_IMAGES.youthCamp,
  },
];

export const WORK_GALLERY = [
  {
    id: 'arts-culture',
    caption: 'Youth arts, culture & social cohesion workshop',
    context: 'Language & Cultural Exchange · Partner Campus',
    image: LEAPS_IMAGES.artsCulture,
  },
  {
    id: 'green-campus',
    caption: 'Sustainable green campus & climate-resilient design',
    context: 'Climate Change, Education & Green Schools',
    image: LEAPS_IMAGES.intlGreenCampus,
  },
  {
    id: 'teacher-workshop',
    caption: 'Interactive faculty training & leadership seminar',
    context: 'School & Educator Support · Peshawar',
    image: LEAPS_IMAGES.teacherWorkshop,
  },
  {
    id: 'wash-station',
    caption: 'Clean drinking water & WASH sanitation station',
    context: 'Holistic Health, Nutrition & Safeguarding',
    image: LEAPS_IMAGES.sustainableWash,
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'LEAPS is a much needed initiative who is managed by experienced and dedicated team who has delivered successfully in past on many occasions. We are deeply satisfied by their professional services.',
    name: 'Mr. Shahjahan Afridi',
    role: 'CEO',
    organisation: 'Afridi Group of Hospitals and Colleges',
    focus: 'Institutional Advisory & Healthcare Education',
  },
  {
    quote:
      'Education, innovation, cultural exchange, and environmental stewardship are powerful drivers of sustainable and inclusive development. LEAPS represents a promising initiative that seeks to bridge knowledge, skills, technology, and community needs while promoting climate awareness and human well-being. I commend Dr. Nasir Azam, and his team for this forward-looking endeavour and wish LEAPS every success in empowering individuals, strengthening institutions, and creating lasting positive change in society.',
    name: 'Dr. Tahir Rasheed',
    role: 'CEO',
    organisation: 'Balochistan Rural Support Programme (BRSP)',
    focus: 'Development, Climate & Human Wellbeing',
  },
  {
    quote:
      'After two terms of on-site classroom observation and Wise Coaching, faculty retention rose noticeably and lesson clarity transformed across our partner campuses.',
    name: 'Tariq Mahmood Afridi',
    role: 'Principal',
    organisation: 'Al-Fajar Model School Network, Peshawar',
    focus: 'School & Educator Support',
  },
];

export const FAQS = [
  {
    question: 'What types of organisations does LEAPS consult for?',
    answer:
      'LEAPS advises private and community school networks, higher education and TNE institutes, private hospital and nursing colleges, NGOs, and Public-Private Partnership (PPP) consortia across Khyber Pakhtunkhwa and Pakistan.',
  },
  {
    question: 'How does a consulting engagement begin?',
    answer:
      'Every engagement starts with a discovery call (Listen), followed by an on-site audit or gap analysis (Diagnose), a clear milestone proposal (Design), and hands-on team implementation with follow-up (Deliver).',
  },
  {
    question: 'What are the six core service streams LEAPS delivers?',
    answer:
      'Our practice integrates six streams: (1) School & Educator Support, (2) Compliance, Research & PPP, (3) Language & Cultural Exchange, (4) Workplace & Organisational Development, (5) Climate Change, Education & Green Schools, and (6) Holistic Health, Nutrition & Safeguarding.',
  },
  {
    question: 'Can donors and partner families also support LEAPS community endowments?',
    answer:
      'Yes. Alongside our consulting advisory, LEAPS stewards targeted philanthropic initiatives for girls’ scholarships, green school WASH facilities, and autism/CBT child support via verified Bank Transfer (IBAN PK87KHYB0166003009121624), JazzCash, and Easypaisa.',
  },
  {
    question: 'How quickly can we schedule a consultation with Dr. Nasir Azam or Atal Rehman Sahibzada?',
    answer:
      'You can book directly via WhatsApp (0324-9835152 / 0332-5521018) or submit our Contact form to receive a response within one business day.',
  },
];

export const DONATION_CAUSES: DonationCause[] = [
  {
    id: 'girls-scholarship',
    title: 'Girls Secondary & Post-Secondary Scholarship Endowment',
    shortTitle: 'Girls Scholarships',
    subtitle: 'Keep talented girls in school after secondary graduation',
    description:
      'Supports tuition, textbooks, exam fees and academic mentoring for deserving female students across Pakistan.',
    suggestedAmountsPKR: [5000, 15000, 35000, 75000],
    suggestedAmountsUSD: [25, 50, 125, 250],
    impactPerUnitPKR: 15000,
    impactUnitLabel: 'covers one full term of academic stipend & books for a girl scholar',
    accentColor: 'maroon',
  },
  {
    id: 'autism-centre',
    title: 'Holistic Health, Safeguarding & Autism Care Centre',
    shortTitle: 'Health, Safeguarding & Autism',
    subtitle: 'Fund nutrition, safeguarding, speech therapy & CBT care',
    description:
      'Directly funds child safeguarding, nutrition education, speech therapy, and CBT for neurodiverse learners.',
    suggestedAmountsPKR: [3000, 10000, 25000, 50000],
    suggestedAmountsUSD: [15, 40, 100, 200],
    impactPerUnitPKR: 5000,
    impactUnitLabel: 'provides two specialized therapy or child wellbeing sessions',
    accentColor: 'sage',
  },
  {
    id: 'green-schools',
    title: 'Climate Change, Education & Green Schools',
    shortTitle: 'Green Schools & Climate',
    subtitle: 'Clean water, WASH facilities, tree planting & solar learning',
    description:
      'Equips schools with clean drinking water, handwashing stations, campus gardens and climate literacy toolkits.',
    suggestedAmountsPKR: [4000, 15000, 40000, 100000],
    suggestedAmountsUSD: [20, 55, 150, 350],
    impactPerUnitPKR: 15000,
    impactUnitLabel: 'equips a partner school with green campus & WASH supplies',
    accentColor: 'sage',
  },
  {
    id: 'teacher-outreach',
    title: 'School Support, Skills Training & Policy Outreach',
    shortTitle: 'Educator & Skills Training',
    subtitle: 'Teacher coaching, workplace skills & research advocacy',
    description:
      'Sponsors on-site teacher development, language exchange seminars, workplace skills cohorts and policy research.',
    suggestedAmountsPKR: [5000, 12000, 30000, 60000],
    suggestedAmountsUSD: [20, 45, 110, 220],
    impactPerUnitPKR: 12000,
    impactUnitLabel: 'trains one school teacher or youth trainee across a full cohort',
    accentColor: 'gold',
  },
  {
    id: 'general-fund',
    title: 'Where Most Needed — LEAPS Core Mission Fund',
    shortTitle: 'Where Most Needed',
    subtitle: 'Flexible support across all six LEAPS service streams',
    description:
      'Allows our leadership team in Peshawar to allocate resources across educational and community priorities.',
    suggestedAmountsPKR: [3000, 10000, 25000, 50000],
    suggestedAmountsUSD: [15, 35, 90, 180],
    impactPerUnitPKR: 10000,
    impactUnitLabel: 'supports community outreach workshops for 25 students and parents',
    accentColor: 'maroon',
  },
];
