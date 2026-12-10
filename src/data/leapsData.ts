export type PageRoute =
  | 'home'
  | 'programmes'
  | 'about'
  | 'impact'
  | 'donate'
  | 'contact'
  | 'privacy'
  | 'terms';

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

export interface ProgrammaticSector {
  id: string;
  label: string;
  title: string;
  summary: string;
  subAreas: { name: string; detail: string }[];
  image: { src: string; fallback: string; alt: string };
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
    alt: 'International adult students and scholars taking notes during a university lecture',
  },
  intlExecutive: {
    src: '/src/assets/images/intl_executive_coaching_1796903776973.jpg',
    fallback: '/images/presentation.jpg',
    alt: 'International education leaders and policy advisors collaborating at a conference table',
  },
  intlGlobalExchange: {
    src: '/src/assets/images/intl_global_exchange_1796903777496.jpg',
    fallback: '/images/presentation.jpg',
    alt: 'Diverse international educators in a modern library curriculum seminar',
  },
  // Founder Image (1 unique image)
  intlDirectorKeynote: {
    src: '/src/assets/images/intl_director_keynote_1796903775981.jpg',
    fallback: '/images/founder.jpg',
    alt: 'Dr. Nasir Azam delivering an international education keynote address',
  },
  // 6 Core Service Stream Images (6 unique images)
  focusedClassroom: {
    src: '/src/assets/images/focused_classroom_lesson_1796903312216.jpg',
    fallback: '/images/presentation.jpg',
    alt: 'Students seated attentively at desks focused on their teacher at the chalkboard',
  },
  languageExchange: {
    src: '/src/assets/images/language_cultural_exchange_1796903315887.jpg',
    fallback: '/images/presentation.jpg',
    alt: 'Educators and learners engaged in a cross-cultural reading seminar circle',
  },
  workplaceSkills: {
    src: '/src/assets/images/workplace_skills_training_1796903316026.jpg',
    fallback: '/images/workshop.jpg',
    alt: 'Young adult learners engaged in workplace and digital skills training',
  },
  greenSchools: {
    src: '/src/assets/images/green_schools_climate_1796903314530.jpg',
    fallback: '/images/wash-project.jpg',
    alt: 'Students and science teacher tending campus saplings and solar garden project',
  },
  researchPolicy: {
    src: '/src/assets/images/research_policy_ppp_1796903314234.jpg',
    fallback: '/images/presentation.jpg',
    alt: 'Researchers, principals and policy advisors reviewing education policy reports',
  },
  holisticHealth: {
    src: '/src/assets/images/holistic_health_safeguarding_1796903313165.jpg',
    fallback: '/images/wash-project.jpg',
    alt: 'Health educator guiding students on nutrition, hygiene and child safeguarding',
  },
  // Our Team Images (2 unique images for the 2 leader cards)
  leadershipRoundtable: {
    src: '/src/assets/images/leadership_roundtable_1796733441099.jpg',
    fallback: '/images/presentation.jpg',
    alt: 'Education directors and school principals in a strategic leadership roundtable',
  },
  intlOperationsLead: {
    src: '/src/assets/images/intl_operations_lead_1796903776617.jpg',
    fallback: '/images/workshop.jpg',
    alt: 'Operations leadership team coordinating school outreach and donor programmes',
  },
  // Future Plans Images (3 unique images)
  girlsScholarship: {
    src: '/src/assets/images/girls_scholarship_future_1796724150039.jpg',
    fallback: '/images/outdoor-activity.jpg',
    alt: 'Young female secondary scholar carrying textbooks in a sunlit courtyard',
  },
  autismTherapy: {
    src: '/src/assets/images/child_autism_therapy_1796733441703.jpg',
    fallback: '/images/outdoor-activity.jpg',
    alt: 'Educational psychologist supporting a child in a calm developmental therapy room',
  },
  youthCamp: {
    src: '/src/assets/images/youth_study_camp_1796733440337.jpg',
    fallback: '/images/outdoor-activity.jpg',
    alt: 'Students learning outdoors in nature with a mentor on a field study excursion',
  },
  // Work in Pictures Gallery Images (4 unique images — zero overlap with sections above!)
  artsCulture: {
    src: '/src/assets/images/arts_culture_peace_1796733441123.jpg',
    fallback: '/images/outdoor-activity.jpg',
    alt: 'Youth collaborating on a community heritage and arts mural',
  },
  intlGreenCampus: {
    src: '/src/assets/images/intl_green_campus_1796903775587.jpg',
    fallback: '/images/wash-project.jpg',
    alt: 'Eco-modern green campus courtyard with solar shading and diverse adult students',
  },
  teacherWorkshop: {
    src: '/src/assets/images/teacher_training_workshop_1796733439216.jpg',
    fallback: '/images/workshop.jpg',
    alt: 'Teachers collaborating in an interactive professional development workshop',
  },
  sustainableWash: {
    src: '/src/assets/images/sustainable_wash_water_1796733438628.jpg',
    fallback: '/images/wash-project.jpg',
    alt: 'Clean school handwashing and WASH water stations in a green campus courtyard',
  },
} as const;

export const HERO_SLIDES = [
  {
    id: 'intl-lecture',
    tag: 'Global Learning & Educator Excellence',
    caption: 'Higher education standards, teacher mastery and structured academic leadership',
    image: LEAPS_IMAGES.intlLecture,
  },
  {
    id: 'intl-policy',
    tag: 'Research, Policy Advocacy & PPP',
    caption: 'International dialogue uniting educators, policymakers and institutional partners',
    image: LEAPS_IMAGES.intlExecutive,
  },
  {
    id: 'intl-exchange',
    tag: 'Language & Cultural Exchange',
    caption: 'Cross-cultural academic seminars, articulation coaching and global study pathways',
    image: LEAPS_IMAGES.intlGlobalExchange,
  },
];

export const LEAPS_CONTACT = {
  organisationName: 'Learning Exchange & Partners Services (LEAPS)',
  tagline: 'Small Leaps in Learning, Giant Leaps in Life',
  motto: 'Leap and the net will appear.',
  pillars: [
    { word: 'Learn', note: 'Practical daily mastery' },
    { word: 'Evolve', note: 'Shared school wisdom' },
    { word: 'Achieve', note: 'Measurable student growth' },
    { word: 'Perform', note: 'Confident educator practice' },
    { word: 'Succeed', note: 'Lasting community change' },
  ],
  address: '11/137/F1 Hayatabad, Peshawar, Pakistan',
  emailPrimary: 'Leapspakistan@gmail.com',
  emailOfficial: 'info@leaps.edu.pk',
  domain: 'leaps.edu.pk',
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

export const OUR_TEAM = [
  {
    name: 'Dr. Nasir Azam',
    role: 'Founding & Managing Director',
    portfolio: 'Research, Policy Advocacy & PPP · Leadership Coaching & Partnerships',
    contact: '0324-9835152',
    image: LEAPS_IMAGES.leadershipRoundtable,
  },
  {
    name: 'Atal Rehman Sahibzada',
    role: 'Operations Manager',
    portfolio: 'School & Educator Support · Operations, Outreach & Donor Coordination',
    contact: '0332-5521018',
    image: LEAPS_IMAGES.intlOperationsLead,
  },
];

export const DIRECTORATES = [
  {
    index: '01',
    title: 'Education, Language & Coaching',
    detail: 'School & Educator Support, Language & Cultural Exchange, and Executive Coaching',
  },
  {
    index: '02',
    title: 'Skills, Research & PPP',
    detail: 'Workplace & Skills Training, Applied Research, Policy Advocacy & Public-Private Partnerships',
  },
  {
    index: '03',
    title: 'Climate & Green Schools',
    detail: 'Climate Change Education, Campus Greening, Clean Water & WASH Infrastructure',
  },
  {
    index: '04',
    title: 'Health, Nutrition & Safeguarding',
    detail: 'Child Safeguarding, Nutrition Education, Autism Support, Speech Therapy & CBT',
  },
];

export const NAME_MEANINGS = [
  {
    term: 'Learning',
    detail:
      'Practical, ongoing development for students, teachers and school leaders grounded in real classroom needs.',
  },
  {
    term: 'Exchange',
    detail:
      'Sharing experience, languages, culture and good practice openly across schools and communities.',
  },
  {
    term: 'Partners Services',
    detail:
      'Building lasting public-private partnerships with schools, educators, families and institutions.',
  },
];

export const CORE_VALUES = [
  {
    index: '01',
    title: 'Education as an Agent of Change',
    description:
      'Quality learning builds dignity, confidence and opportunity across generations.',
  },
  {
    index: '02',
    title: 'Inclusion & Child Safeguarding',
    description:
      'Protecting safety, health, girls’ access and neurodiverse learners everywhere.',
  },
  {
    index: '03',
    title: 'Evidence, Policy & Green Stewardship',
    description:
      'Linking classroom practice with research, policy advocacy and climate responsibility.',
  },
  {
    index: '04',
    title: 'Dignity, Mentorship & Care',
    description:
      'Respect, psychological wellbeing and steady long-term mentorship.',
  },
];

export const PROGRAMMATIC_SECTORS: ProgrammaticSector[] = [
  {
    id: 'school-educator-support',
    label: 'School & Educator Support',
    title: 'School & Educator Support',
    summary:
      'Strengthening private and community schools through classroom-focused teacher development, curriculum guidance, school evaluation and leadership coaching.',
    subAreas: [
      {
        name: 'Private School Collaboration',
        detail: 'Cross-school networks, outreach and shared academic standards across Pakistan.',
      },
      {
        name: 'Teacher Training & Observation',
        detail: 'Practical classroom pedagogy, Coordination for Leadership and Wise Coaching.',
      },
      {
        name: 'School Improvement & Evaluation',
        detail: 'Curriculum planning, institutional capacity building and faculty mentoring.',
      },
    ],
    image: LEAPS_IMAGES.focusedClassroom,
  },
  {
    id: 'language-cultural-exchange',
    label: 'Language & Cultural Exchange',
    title: 'Language & Cultural Exchange',
    summary:
      'Building articulation, multilingual fluency, cultural understanding and student exchange pathways connecting campuses across regions and abroad.',
    subAreas: [
      {
        name: 'Wise Coaching & Articulation',
        detail: 'Structured speaking, academic writing and critical expression for learners and faculty.',
      },
      {
        name: 'Student Exchanges & Study Tours',
        detail: 'Inter-school cultural dialogues, heritage learning and foreign study advising.',
      },
      {
        name: 'Arts, Literature & Peace Forums',
        detail: 'Reading circles, community storytelling and peaceful social cohesion.',
      },
    ],
    image: LEAPS_IMAGES.languageExchange,
  },
  {
    id: 'workplace-skills-training',
    label: 'Workplace & Skills Training',
    title: 'Workplace & Skills Training',
    summary:
      'Equipping youth, educators and professionals with career readiness, digital literacy, executive coaching and accredited short certifications.',
    subAreas: [
      {
        name: 'Vocational & Digital Readiness',
        detail: 'Practical workplace workflows, communication skills and applied technology.',
      },
      {
        name: 'Ontological & Executive Coaching',
        detail: 'Transitional life coaching and executive mentorship for institutional leaders.',
      },
      {
        name: 'Accredited Short Courses',
        detail: 'Targeted professional certifications and career counselling for young people.',
      },
    ],
    image: LEAPS_IMAGES.workplaceSkills,
  },
  {
    id: 'climate-green-schools',
    label: 'Climate & Green Schools',
    title: 'Climate Change, Education and Green Schools',
    summary:
      'Embedding climate literacy, campus sustainability, rainwater stewardship, tree plantation and clean WASH infrastructure across partner schools.',
    subAreas: [
      {
        name: 'Green School Campuses',
        detail: 'Campus gardening, composting, waste reduction and solar/energy awareness.',
      },
      {
        name: 'Climate Education & Nature Camps',
        detail: 'Student-led environmental stewardship, eco-clubs and outdoor field learning.',
      },
      {
        name: 'Water Conservation & WASH',
        detail: 'Clean water access, handwashing infrastructure and climate-resilient facilities.',
      },
    ],
    image: LEAPS_IMAGES.greenSchools,
  },
  {
    id: 'research-policy-ppp',
    label: 'Research, Policy Advocacy & PPP',
    title: 'Research, Policy Advocacy & PPP',
    summary:
      'Bridging classroom realities and systemic reform through applied educational research, policy dialogue and Public-Private Partnerships (PPP).',
    subAreas: [
      {
        name: 'Applied Education Research',
        detail: 'Data-driven studies on girls’ retention, teacher quality and learning outcomes.',
      },
      {
        name: 'Policy Advocacy Briefs',
        detail: 'Constructive policy recommendations shared with provincial and local stakeholders.',
      },
      {
        name: 'Public-Private Partnerships (PPP)',
        detail: 'Collaborative models uniting private schools, communities and public institutions.',
      },
    ],
    image: LEAPS_IMAGES.researchPolicy,
  },
  {
    id: 'health-nutrition-safeguarding',
    label: 'Health, Nutrition & Safeguarding',
    title: 'Holistic Health, Nutrition & Safeguarding',
    summary:
      'Caring for the whole child through child safeguarding standards, nutrition awareness, WASH hygiene, autism support, speech therapy and CBT.',
    subAreas: [
      {
        name: 'Child Safeguarding & Protection',
        detail: 'Safe school protocols, dignity-centered policies and parent safeguarding workshops.',
      },
      {
        name: 'Holistic Health & Nutrition',
        detail: 'Student nutrition awareness, preventive hygiene and safe sanitation practices.',
      },
      {
        name: 'Autism, Speech & CBT Support',
        detail: 'Dedicated developmental care, behavioural therapy and mental wellbeing guidance.',
      },
    ],
    image: LEAPS_IMAGES.holisticHealth,
  },
];

export const PROGRAMMES = PROGRAMMATIC_SECTORS.map((sector, index) => ({
  id: sector.id,
  index: `0${index + 1}`,
  category: 'Core Service Stream',
  title: sector.title,
  summary: sector.summary,
  outcomes: sector.subAreas.map((sub) => `${sub.name} — ${sub.detail}`),
  image: sector.image,
}));

export const SERVICE_AREAS = {
  educationAndLeadership: [
    'School & Educator Support and classroom observation',
    'Language & Cultural Exchange and Wise Articulation',
    'Workplace & Skills Training and executive coaching',
    'Research, Policy Advocacy & Public-Private Partnerships (PPP)',
    'School development, evaluation and institutional capacity building',
  ],
  learnersAndCommunities: [
    'Climate Change, Education and Green Schools initiatives',
    'Holistic Health, Nutrition & Child Safeguarding programmes',
    'Autism support, speech therapy, CBT and wellbeing care',
    'Girls’ post-secondary scholarships and career counselling',
    'WASH clean water, sanitation and parent workshops',
  ],
};

export const FUTURE_PLANS = [
  {
    id: 'girls-scholarships',
    causeId: 'girls-scholarship',
    timeline: 'Planned Endowment · Launching Next Year',
    title: 'Scholarships for Girls',
    description:
      'A family-funded endowment helping deserving girls continue education after secondary school.',
    image: LEAPS_IMAGES.girlsScholarship,
  },
  {
    id: 'autism-centre',
    causeId: 'autism-centre',
    timeline: 'In Development · Peshawar',
    title: 'Centre for Children',
    description:
      'A dedicated centre for children with autism offering speech therapy, behavioural therapy and CBT.',
    image: LEAPS_IMAGES.autismTherapy,
  },
  {
    id: 'green-schools-plan',
    causeId: 'green-schools',
    timeline: 'Nationwide Expansion · Pakistan',
    title: 'Youth & Green Schools Outreach',
    description:
      'Scaling Climate Change Education, Youth Camps and Public-Private Partnerships nationwide.',
    image: LEAPS_IMAGES.youthCamp,
  },
];

export const WORK_GALLERY = [
  {
    id: 'arts-culture',
    caption: 'Youth arts, culture & social cohesion project',
    context: 'Language & Cultural Exchange · Partner Campus',
    image: LEAPS_IMAGES.artsCulture,
  },
  {
    id: 'green-campus',
    caption: 'Sustainable green campus & solar architecture',
    context: 'Climate Change, Education & Green Schools',
    image: LEAPS_IMAGES.intlGreenCampus,
  },
  {
    id: 'teacher-workshop',
    caption: 'Interactive teacher training & faculty workshop',
    context: 'School & Educator Support · Peshawar',
    image: LEAPS_IMAGES.teacherWorkshop,
  },
  {
    id: 'wash-station',
    caption: 'Clean water & campus WASH hygiene facilities',
    context: 'Holistic Health, Nutrition & Safeguarding',
    image: LEAPS_IMAGES.sustainableWash,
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
      'Allows our leadership team in Peshawar to allocate resources across all six educational and community streams.',
    suggestedAmountsPKR: [3000, 10000, 25000, 50000],
    suggestedAmountsUSD: [15, 35, 90, 180],
    impactPerUnitPKR: 10000,
    impactUnitLabel: 'supports community outreach workshops for 25 students and parents',
    accentColor: 'maroon',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Before partnering with LEAPS, our faculty worked in isolation with very little practical feedback. After two terms of on-site coaching and cross-school exchanges, classroom focus and student participation improved noticeably across every grade.',
    name: 'Tariq Mahmood Afridi',
    role: 'Principal',
    organisation: 'Al-Fajar Model School, Peshawar',
    focus: 'School & Educator Support',
  },
  {
    quote:
      'Dr. Nasir Azam’s Wise Coaching and Articulation workshops changed how I guide both my staff and senior students. Instead of relying on rote lectures, our teachers now lead focused discussions where every learner engages thoughtfully.',
    name: 'Shazia Bibi',
    role: 'Senior Academic Coordinator',
    organisation: 'Frontier Scholars Academy, Nowshera',
    focus: 'Language & Cultural Exchange',
  },
  {
    quote:
      'Finding empathetic, structured speech and behavioural guidance for our son felt overwhelming until we connected with LEAPS. Their safeguarding ethos, CBT techniques and parent workshops brought calm and steady progress into our home.',
    name: 'Kamran & Sadia Yousafzai',
    role: 'Parents of a Primary Learner',
    organisation: 'Hayatabad Community Cohort, Peshawar',
    focus: 'Holistic Health, Nutrition & Safeguarding',
  },
  {
    quote:
      'Integrating Green Schools and WASH hygiene habits transformed our campus environment. Students actively care for campus trees and clean water stations, and seasonal attendance has stayed remarkably steady.',
    name: 'Farooq Shah',
    role: 'School Administrator',
    organisation: 'Khyber Progressive Campus, Mardan',
    focus: 'Climate Change, Education & Green Schools',
  },
];

export const FAQS = [
  {
    question: 'What are the six core service streams of LEAPS?',
    answer:
      'LEAPS operates across six integrated streams: (1) School & Educator Support, (2) Language & Cultural Exchange, (3) Workplace & Skills Training, (4) Climate Change, Education and Green Schools, (5) Research, Policy Advocacy & PPP, and (6) Holistic Health, Nutrition & Safeguarding.',
  },
  {
    question: 'How does LEAPS use donations and how can I contribute from Pakistan or abroad?',
    answer:
      'Every contribution directly supports girls’ post-secondary scholarships, green schools & WASH facilities, holistic health/autism support, and educator/skills training. Transfer directly via our official bank account (Account 3009121624, IBAN PK87KHYB0166003009121624), JazzCash, or Easypaisa on the Donate page.',
  },
  {
    question: 'Can my school partner with LEAPS for teacher training, Green Schools, or PPP initiatives?',
    answer:
      'Yes. We collaborate with private and community schools as well as public-private partners across Pakistan on teacher development, green campus projects, safeguarding frameworks, and applied educational research.',
  },
  {
    question: 'What services are included under Holistic Health, Nutrition & Safeguarding?',
    answer:
      'This stream covers child safeguarding protocols, school nutrition and hygiene awareness, WASH sanitation, and specialized child psychology care including speech therapy, behavioural therapy, and CBT for children with autism.',
  },
  {
    question: 'Who leads LEAPS and how is accountability maintained?',
    answer:
      'LEAPS is led by Founding & Managing Director Dr. Nasir Azam (0324-9835152) alongside Operations Manager Atal Rehman Sahibzada (0332-5521018) from 11/137/F1 Hayatabad, Peshawar.',
  },
];
