import { 
  User, 
  BookOpen, 
  Briefcase, 
  GraduationCap, 
  Award, 
  FileText, 
  Target 
} from 'lucide-react';
import { NavItem, Experience, EducationItem, Certification, Publication, FeedbackItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { id: 'philosophy', label: 'Philosophy', icon: BookOpen },
  { id: 'career', label: 'Career', icon: Briefcase },
  { id: 'curriculum', label: 'Curriculum', icon: GraduationCap },
  { id: 'development', label: 'Professional', icon: Award },
];

export const GRID_ITEMS = [
  {
    id: 'philosophy',
    title: 'Teaching Philosophy',
    subtitle: 'Inquiry • Sustainability • Global',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=2674&auto=format&fit=crop', // Nature/Sustainability
    colSpan: 'md:col-span-1'
  },
  {
    id: 'career',
    title: 'Career Timeline',
    subtitle: 'Leadership & Experience',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2670&auto=format&fit=crop', // Architecture/Building
    colSpan: 'md:col-span-1'
  },
  {
    id: 'curriculum',
    title: 'Curriculum Design',
    subtitle: 'MYP Basecamp & DP Geography',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=2673&auto=format&fit=crop', // Books/Library
    colSpan: 'md:col-span-2'
  },
  {
    id: 'development',
    title: 'Professional Growth',
    subtitle: 'Certifications, Research & Awards',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2670&auto=format&fit=crop', // Team/Meeting
    colSpan: 'md:col-span-2'
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp1',
    role: 'Individuals & Societies Educator',
    institution: 'Munich International School',
    location: 'Munich, Germany',
    period: 'Aug 2025 - Present',
    description: [
      'Provide strategic leadership to the Geography Department, overseeing curriculum development and faculty training.'
    ]
  },
  {
    id: 'exp2',
    role: 'Head of Geography | IB MYP, IBDP & TOK Facilitator',
    institution: 'Northfields International School',
    location: 'Mauritius',
    period: 'Aug 2018 - July 2025',
    description: [
      'Provide strategic leadership to the Geography Department, overseeing curriculum development and faculty training.',
      'Led MYP Implementation in Geography and enhanced IB MYP basecamp (2022), complying with IB PSP 2020.',
      'Spearhead initiatives to enhance education quality, integrating technology and experiential learning.',
      'Advise the Senior Leadership Team on departmental policies, schemes of work, and resource planning.',
      'Mentor students for Geography IGCSE, A-Level, and IB assessments (EE/IA).'
    ]
  },
  {
    id: 'exp3',
    role: 'Geography Facilitator & Activity Coordinator',
    institution: 'Indus International School',
    location: 'Hyderabad, India',
    period: 'Jun 2016 - Jul 2018',
    description: [
      'Taught IB MYP and DP Geography; utilized creative teaching styles and differentiated instruction.',
      'Served as Activity Coordinator, conceiving extracurricular clubs, sports, and field trips.',
      'Supported School Leadership in strategic operational goals and fostered a professional learning community.',
      'Received "Best District Teacher Award" (2017-18) for encouraging student participation in Olympiads.'
    ]
  },
  {
    id: 'exp4',
    role: 'Lecturer',
    institution: 'Hyderabad School of Business',
    location: 'Hyderabad, India',
    period: 'Jul 2013 - Mar 2016',
    description: [
      'Taught MBA, BBA & B.Com courses (Edexcel UK subjects).',
      'Leveraged expertise in business management, research methodology, and behavioral science.',
      'Integrated technology for spatial analysis and data visualization in curriculum.'
    ]
  },
  {
    id: 'exp5',
    role: 'Assistant Professor',
    institution: 'Accman Institute of Management',
    location: 'Greater Noida, India',
    period: 'Jul 2011 - May 2013',
    description: [
      'Delivered lectures on management and geography related topics.',
      'Engaged in research and student mentorship programs.'
    ]
  },
  {
    id: 'exp6',
    role: 'Trainer Communication',
    institution: 'Wigan and Leigh College',
    location: 'Noida, India',
    period: 'Apr 2008 - Jul 2010',
    description: ['Facilitated communication skills training and development for students.']
  },
  {
    id: 'exp7',
    role: 'Lecturer / Geography Teacher',
    institution: 'MS University / Nava Rachana School',
    location: 'Vadodara, India',
    period: '2004 - 2007',
    description: ['Early career roles teaching Geography at university and senior secondary levels.']
  }
];

export const EDUCATION: EducationItem[] = [
  { id: 'edu1', degree: 'M.Ed. (International)', institution: 'Birmingham City University (BCU), UK' },
  { id: 'edu2', degree: 'PGDEi', institution: 'Birmingham University, UK', year: '' },
  { id: 'edu3', degree: 'PGDHRD / MBA', institution: 'Maharaja Sayaji Rao University of Baroda, India', year: '' },
  { id: 'edu4', degree: 'M.Sc. (Geography)', institution: 'Maharaja Sayaji Rao University of Baroda, India', year: '' },
  { id: 'edu5', degree: 'B.Sc. (Hons.) Geography', institution: 'Maharaja Sayaji Rao University of Baroda, India', year: '' },
];

export const CERTIFICATIONS: Certification[] = [
  { id: 'c1', title: 'IB Cat 2 TOK', issuer: 'International Baccalaureate', year: '' },
  { id: 'c2', title: 'IB Examiner: World Studies EE', issuer: 'International Baccalaureate', year: '' },
  { id: 'c3', title: 'IBDP Cat 3: Supervisor in EE', issuer: 'International Baccalaureate', year: '' },
  { id: 'c4', title: 'IBDP Cat 2: Geography', issuer: 'International Baccalaureate', year: '' },
  { id: 'c5', title: 'IB MYP Cat 1: Individuals & Societies', issuer: 'International Baccalaureate', year: '' },
  { id: 'c6', title: 'Certification in TOK Theory', issuer: 'International Baccalaureate', year: '' },
  { id: 'c7', title: 'IELTS Trainer Certification', issuer: 'British Council, New Delhi', year: '' },
];

export const PUBLICATIONS: Publication[] = [
  { id: 'p1', title: 'Changing Urban Land Use Pattern and Growth of Vadodara City', type: 'Paper', venue: 'BHU', date: '2010' },
  { id: 'p2', title: 'Urban Water Management of Baroda City', type: 'Paper', venue: 'International Seminar, Osmania University', date: 'Dec 2011' },
  { id: 'p3', title: 'Corporate Communication - A study at Times of India', type: 'Paper', venue: 'Vellore Institute of Management', date: '2013' },
  { id: 'p4', title: 'Employability and Skills Building in Students', type: 'Paper', venue: 'CMR Institute of Management, Bangalore', date: '2013' },
  { id: 'p5', title: 'Culture of Call Centre Industry', type: 'Paper', venue: 'Intl Conference, Vellore Business School', date: '2013' },
  { id: 'p6', title: 'Interview: Dolly Sirohi - Geography Facilitator', type: 'Interview', venue: 'India School News / Education Journal', date: 'Published', link: 'https://www.indiaschoolnews.com' },
];

export const FEEDBACK: FeedbackItem[] = [
  { 
    id: 'f1', 
    author: 'District Education Authority', 
    role: 'Hyderabad, India', 
    text: 'Recipient of the Best District Teacher Award (2017-18) for encouraging student participation in the IGKO Olympiad.',
    isAward: true
  },
  { 
    id: 'f2', 
    author: 'SANGO Olympiad', 
    role: 'Organization', 
    text: 'Certificate of Appreciation for making SANGO (South African Olympiad) successful in 2021 and 2023.',
    isAward: true
  },
];