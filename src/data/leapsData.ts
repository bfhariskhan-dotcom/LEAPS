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

export const LEAPS_IMAGES = {
  logo: {
    src: '/images/logo.jpg',
    fallback: 'https://i.postimg.cc/nh0FT0fK/logo.jpg',
    alt: 'LEAPS — Learning Exchange & Partners Services official crest',
  },
  heroClassroom: {
    src: '/src/assets/images/hero_leaps_classroom_1796724149391.jpg',
    fallback: '/images/presentation.jpg',
    alt: 'Pakistani schoolgirls and educator collaborating in a sunlit classroom',
  },
  girlsScholarship: {
    src: '/src/assets/images/girls_scholarship_future_1796724150039.jpg',
    fallback: '/images/outdoor-activity.jpg',
    alt: 'Young female secondary student in Pakistan carrying textbooks in a sunlit courtyard',
  },
  founder: {
    src: '/images/founder.jpg',
    fallback: 'https://i.postimg.cc/sgwjKwCh/Message-from-the-Founder.jpg',
    alt: 'Dr. Nasir Azam addressing school leaders and educators during a LEAPS session',
  },
  presentation: {
    src: '/images/presentation.jpg',
    fallback: 'https://i.postimg.cc/4xBfwBRK/Presentation-and-group-discussion.jpg',
    alt: 'Presentation and group discussion with school leaders',
  },
  washProject: {
    src: '/images/wash-project.jpg',
    fallback: 'https://i.postimg.cc/VkDf4DP0/WASH-project-handwashing-and-sanitation-facilities.jpg',
    alt: 'WASH project handwashing and sanitation facilities at a partner school',
  },
  workshop: {
    src: '/images/workshop.jpg',
    fallback: 'https://i.postimg.cc/cLXxTXGv/Workshop-facilitation.jpg',
    alt: 'Workshop facilitation led by Dr. Nasir Azam',
  },
  outdoorActivity: {
    src: '/images/outdoor-activity.jpg',
    fallback: 'https://i.postimg.cc/y8v1nvCk/Outdoor-activity-with-children.jpg',
    alt: 'Outdoor community learning activity with children',
  },
} as const;

export const LEAPS_CONTACT = {
  organisationName: 'Learning Exchange & Partners Services (LEAPS)',
  tagline: 'Small Leaps in Learning, Giant Leaps in Life',
  motto: 'Leap and the net will appear.',
  pillars: ['Learn', 'Evolve', 'Achieve', 'Perform', 'Succeed'],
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
    currency: 'PKR (Pakistani Rupees)',
    iban: 'PK87KHYB0166003009121624',
  },
};

export const NAME_MEANINGS = [
  {
    term: 'Learning',
    detail:
      'Practical, ongoing development for students, teachers and school leaders grounded in real classroom needs.',
  },
  {
    term: 'Exchange',
    detail:
      'Sharing experience, teaching methods, ideas and good practice openly across schools and local communities.',
  },
  {
    term: 'Partners Services',
    detail:
      'Building lasting, trustworthy relationships with schools, educators, families and supporting organisations.',
  },
];

export const CORE_VALUES = [
  {
    index: '01',
    title: 'Education as an Agent of Change',
    description:
      'We treat quality learning as the strongest pathway for dignity, confidence and upward mobility across generations.',
  },
  {
    index: '02',
    title: 'Inclusion of Underserved Communities',
    description:
      'Every initiative prioritizes children—especially girls and neurodiverse learners—in areas with limited educational infrastructure.',
  },
  {
    index: '03',
    title: 'Collaboration & Practical Learning',
    description:
      'Instead of abstract theory, we facilitate school-based peer exchange, workshops and measurable classroom practice.',
  },
  {
    index: '04',
    title: 'Dignity, Mentorship & Care',
    description:
      'Students, teachers and families are supported with respect, psychological wellbeing and steady long-term mentorship.',
  },
];

export const PROGRAMMES = [
  {
    id: 'school-collaboration',
    index: '01',
    category: 'Schools & Networks',
    title: 'Private School Collaboration',
    summary:
      'Our main area of work is collaboration with private schools across Pakistan. We build links between schools, coordinate school outreach, support different categories of schools and help teachers exchange experience and practice.',
    outcomes: [
      'Cross-school peer networks & leadership roundtables',
      'Coordinated outreach across diverse school tiers',
      'Shared academic standards & resource exchange',
    ],
    image: LEAPS_IMAGES.presentation,
  },
  {
    id: 'teacher-development',
    index: '02',
    category: 'Faculty & Leadership',
    title: 'Teacher Development and School Outreach',
    summary:
      'We provide practical, school-based professional development, leadership support and on-the-ground coordination. This includes Coordination for Leadership and Education and Wise Coaching and Articulation.',
    outcomes: [
      'Classroom observation and practical pedagogy coaching',
      'Coordination for Leadership and Education',
      'Wise Coaching and Articulation for faculty clarity',
    ],
    image: LEAPS_IMAGES.workshop,
  },
  {
    id: 'mentorship-coaching',
    index: '03',
    category: 'Personal & Executive Growth',
    title: 'Mentorship and Coaching',
    summary:
      'We offer ontological life coaching, transitional coaching and executive coaching, along with mentorship for teachers, school leaders and young people.',
    outcomes: [
      'Ontological and transitional life coaching',
      'Executive coaching for principals and directors',
      'Structured youth career & academic mentoring',
    ],
    image: LEAPS_IMAGES.founder,
  },
  {
    id: 'psychology-support',
    index: '04',
    category: 'Child Wellbeing',
    title: 'Psychology and Child Support',
    summary:
      'Our areas of support include services for children with autism, speech therapy, behavioural and cognitive behavioural therapy (CBT), and wellbeing support.',
    outcomes: [
      'Dedicated developmental support for children with autism',
      'Individualized speech therapy & communication plans',
      'Behavioural therapy, CBT and family wellbeing guidance',
    ],
    image: LEAPS_IMAGES.outdoorActivity,
  },
];

export const SERVICE_AREAS = {
  educationAndLeadership: [
    'Teacher training and professional development',
    'Curriculum and academic support',
    'School development, evaluation and improvement',
    'Leadership development, coaching and mentoring',
    'Capacity building, strategic support and institutional development',
  ],
  learnersAndCommunities: [
    'Student exchanges, study tours and nature camps',
    'Parent and community workshops',
    'Scholarship support and career counselling',
    'Speech therapy, CBT and wellbeing support',
    'Accredited short courses and certifications',
  ],
};

export const FUTURE_PLANS = [
  {
    id: 'girls-scholarships',
    causeId: 'girls-scholarship',
    timeline: 'Planned Endowment · Launching Next Year',
    title: 'Scholarships for Girls',
    description:
      'LEAPS is establishing a family-funded endowment to ensure deserving girls can continue their education beyond secondary school without financial interruption.',
    image: LEAPS_IMAGES.girlsScholarship,
  },
  {
    id: 'autism-centre',
    causeId: 'autism-centre',
    timeline: 'In Development · Peshawar',
    title: 'Centre for Children',
    description:
      'A dedicated support centre for children with autism is in the pipeline, offering structured speech therapy, behavioural guidance and cognitive behavioural therapy (CBT).',
    image: LEAPS_IMAGES.outdoorActivity,
  },
  {
    id: 'national-outreach',
    causeId: 'teacher-outreach',
    timeline: 'Nationwide Expansion · Pakistan',
    title: 'School Outreach and Partnerships',
    description:
      'Expanding school outreach and institutional partnerships across Pakistan through Coordination for Leadership and Education and Wise Coaching and Articulation.',
    image: LEAPS_IMAGES.washProject,
  },
];

export const WORK_GALLERY = [
  {
    id: 'presentation',
    caption: 'Presentation and group discussion',
    context: 'School Leadership Exchange · Khyber Pakhtunkhwa',
    image: LEAPS_IMAGES.presentation,
  },
  {
    id: 'wash',
    caption: 'WASH project handwashing and sanitation facilities',
    context: 'School Infrastructure & Hygiene · Partner Campus',
    image: LEAPS_IMAGES.washProject,
  },
  {
    id: 'workshop',
    caption: 'Workshop facilitation',
    context: 'Teacher Capacity Building · Dr. Nasir Azam',
    image: LEAPS_IMAGES.workshop,
  },
  {
    id: 'outdoor',
    caption: 'Outdoor activity with children',
    context: 'Learner Engagement & Wellbeing · Community Session',
    image: LEAPS_IMAGES.outdoorActivity,
  },
];

export const DONATION_CAUSES: DonationCause[] = [
  {
    id: 'girls-scholarship',
    title: 'Girls Secondary & Post-Secondary Scholarship Endowment',
    shortTitle: 'Girls Scholarships',
    subtitle: 'Keep talented girls in school after secondary graduation',
    description:
      'Supports tuition, textbooks, exam fees and academic mentoring for deserving female students in underserved communities across Pakistan.',
    suggestedAmountsPKR: [5000, 15000, 35000, 75000],
    suggestedAmountsUSD: [25, 50, 125, 250],
    impactPerUnitPKR: 15000,
    impactUnitLabel: 'covers one full term of academic stipend & books for a girl scholar',
    accentColor: 'maroon',
  },
  {
    id: 'autism-centre',
    title: 'Centre for Children — Autism, Speech & CBT Support',
    shortTitle: 'Child Support & Autism',
    subtitle: 'Fund specialized therapy sessions and diagnostic care',
    description:
      'Directly funds speech therapy, cognitive behavioural therapy (CBT), sensory learning materials and parent counselling for children with autism.',
    suggestedAmountsPKR: [3000, 10000, 25000, 50000],
    suggestedAmountsUSD: [15, 40, 100, 200],
    impactPerUnitPKR: 5000,
    impactUnitLabel: 'provides two specialized speech or behavioural therapy sessions',
    accentColor: 'sage',
  },
  {
    id: 'teacher-outreach',
    title: 'Teacher Development & Rural School Outreach',
    shortTitle: 'Teacher Training',
    subtitle: 'Equip educators with practical classroom mastery',
    description:
      'Sponsors on-site teacher workshops, leadership coaching and instructional toolkits for resource-constrained private and community schools.',
    suggestedAmountsPKR: [5000, 12000, 30000, 60000],
    suggestedAmountsUSD: [20, 45, 110, 220],
    impactPerUnitPKR: 12000,
    impactUnitLabel: 'trains one school teacher across a full practical coaching cohort',
    accentColor: 'gold',
  },
  {
    id: 'wash-facilities',
    title: 'WASH Handwashing & Safe School Sanitation',
    shortTitle: 'WASH Facilities',
    subtitle: 'Clean water, hygiene education and dignified sanitation',
    description:
      'Builds and maintains handwashing stations, clean drinking water access and hygiene murals in partner schools so children stay healthy and in class.',
    suggestedAmountsPKR: [4000, 15000, 40000, 100000],
    suggestedAmountsUSD: [20, 55, 150, 350],
    impactPerUnitPKR: 15000,
    impactUnitLabel: 'equips a classroom hygiene corner with clean water taps and supplies',
    accentColor: 'sage',
  },
  {
    id: 'general-fund',
    title: 'Where Most Needed — LEAPS Core Mission Fund',
    shortTitle: 'Where Most Needed',
    subtitle: 'Flexible support across all active LEAPS programmes',
    description:
      'Allows our leadership team in Peshawar to allocate resources rapidly to urgent school outreach, mentorship cohorts and community workshops.',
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
      'Before partnering with LEAPS, our faculty worked in isolation with very little practical feedback. After two terms of on-site coaching and cross-school exchanges, teacher confidence and student classroom participation improved noticeably across every grade.',
    name: 'Tariq Mahmood Afridi',
    role: 'Principal',
    organisation: 'Al-Fajar Model School, Peshawar',
    focus: 'Private School Collaboration',
  },
  {
    quote:
      'Dr. Nasir Azam’s Wise Coaching and Articulation workshops changed how I guide both my staff and senior students. Instead of relying on rote lectures, our teachers now run structured group discussions where every learner is heard.',
    name: 'Shazia Bibi',
    role: 'Senior Academic Coordinator',
    organisation: 'Frontier Scholars Academy, Nowshera',
    focus: 'Teacher Development & Outreach',
  },
  {
    quote:
      'Finding empathetic, structured speech and behavioural guidance for our son felt overwhelming until we connected with LEAPS. Their patience, CBT techniques and parent workshops brought calm and steady progress into our home.',
    name: 'Kamran & Sadia Yousafzai',
    role: 'Parents of a Primary Learner',
    organisation: 'Hayatabad Community Cohort, Peshawar',
    focus: 'Psychology & Child Support',
  },
  {
    quote:
      'The WASH handwashing and sanitation upgrade transformed daily hygiene habits at our campus. Children enthusiastically use the new stations, and attendance during seasonal illness months has stayed remarkably steady.',
    name: 'Farooq Shah',
    role: 'School Administrator',
    organisation: 'Khyber Progressive Campus, Mardan',
    focus: 'WASH & School Environment',
  },
];

export const FAQS = [
  {
    question: 'How does LEAPS use donations and how can I contribute from Pakistan or abroad?',
    answer:
      'Every contribution directly supports our four core areas: girls’ post-secondary scholarship stipends, child psychology & autism therapy sessions, school-based teacher development, and campus WASH facilities. You can submit a pledge directly on our Donate page for instant confirmation, transfer via bank/IBFT, or coordinate directly with our Operations Manager (Atal Rehman Sahibzada, 0332-5521018) for official receipts and institutional sponsorships.',
  },
  {
    question: 'Can my school partner with LEAPS for teacher training or academic evaluation?',
    answer:
      'Yes. Private School Collaboration and Teacher Development are central to LEAPS. We work with diverse categories of private and community schools across Pakistan to deliver classroom-based coaching, curriculum support, school evaluation, and cross-school teacher exchanges. Use our Contact page or email Leapspakistan@gmail.com to schedule an initial school assessment.',
  },
  {
    question: 'What services are planned for the Centre for Children with Autism?',
    answer:
      'Our upcoming Centre for Children is designed around individualized developmental care, including speech therapy, behavioural therapy, cognitive behavioural therapy (CBT), and parent wellbeing workshops. Families can already reach out for guidance and inclusion support while the dedicated Peshawar facility scales up.',
  },
  {
    question: 'How does the Scholarships for Girls endowment work?',
    answer:
      'LEAPS is establishing a family-funded endowment specifically to prevent financial barriers from ending a girl’s education after secondary school. Donors can pledge one-time endowment gifts or recurring annual sponsorships; every pledge receives a tracked reference ID and progress updates.',
  },
  {
    question: 'Who leads LEAPS and how is accountability maintained?',
    answer:
      'LEAPS is led by Founding & Managing Director Dr. Nasir Azam alongside Operations Manager Atal Rehman Sahibzada from our office at 11/137/F1 Hayatabad, Peshawar. Programme directors and managers oversee psychology, scholarships, teacher professional development, and climate-related initiatives with clear institutional reporting.',
  },
  {
    question: 'Do you offer individual mentorship or executive coaching for school leaders?',
    answer:
      'Yes. We offer ontological life coaching, transitional coaching, and executive coaching tailored for school principals, institutional leaders, educators, and young adults navigating career or academic transitions.',
  },
];
