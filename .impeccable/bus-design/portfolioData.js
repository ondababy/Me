import portrait from '../assets/images/portrait.webp';
import rForEveryone from '../assets/pdf/R_for_Everyone.pdf';
import generativeAI from '../assets/pdf/Generative_AI_PromptEngineering.pdf';

export const person = {
  name: 'Adrian Philip T. Onda',
  title: 'Full Stack Developer',
  location: 'Taguig City',
  email: 'adrianonda373@gmail.com',
  phone: '09491183070',
  portrait,
};

export const links = [
  { label: 'GitHub', url: 'https://github.com/ondababy' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/adrian-philip-onda-a2bb15374/' },
  { label: 'Instagram', url: 'https://www.instagram.com/drnphlp/' },
];

export const about = [
  'I’m a full stack developer. I finished my BS in Information Technology at TUP Taguig in 2026.',
  'I build web applications with JavaScript, Python and PHP, and I have worked on mobile, augmented reality and AI-assisted projects. Outside my day job I take sideline projects.',
];

export const facts = [
  ['Location', 'Taguig City'],
  ['Degree', 'BS Information Technology, TUP Taguig'],
  ['Languages', 'English, Filipino'],
  ['Strengths', 'Problem solving, teamwork, leadership, communication'],
];

/* Words for the dot-matrix sign: capital letters and spaces only. */
export const signs = ['WEB SYSTEMS', 'BOOKING', 'POINT OF SALE', 'SCHOOL SITES', 'ONLINE STORES', 'AI ARCHIVES'];

export const services = [
  {
    id: 'web',
    name: 'Web system',
    covers: 'The screens your staff use, the database behind them and the reports that come out',
    tools: 'React, Node.js, Express, MySQL, MongoDB',
    before: 'In-house systems at the Asian Institute of Management',
    ask: 'I need a web system.',
  },
  {
    id: 'booking',
    name: 'Booking or point of sale',
    covers: 'Transactions, users and reports',
    before: 'The booking and POS systems I worked on as an intern at the Asian Institute of Management',
    ask: 'I need a booking or point-of-sale system.',
  },
  {
    id: 'school',
    name: 'School website',
    covers: 'Public information pages for the school',
    tools: 'JavaScript, CSS',
    before: 'Western Bicutan National High School website',
    ask: 'I need a school website.',
  },
  {
    id: 'store',
    name: 'Online store',
    covers: 'The whole store, front end to back end',
    tools: 'MERN, Laravel, PHP',
    before: 'Several online store builds',
    ask: 'I need an online store.',
  },
  {
    id: 'archive',
    name: 'Archive with AI search',
    covers: 'Storing, organizing and finding documents',
    before: 'QRchive, an AI-powered thesis archive',
    ask: 'I need an archive with AI search.',
  },
];

export const service = [
  {
    dates: '2026 to present',
    position: 'Application Developer',
    office: 'Asian Institute of Management',
    duties: [],
  },
  {
    dates: '2026',
    position: 'Full Stack Web Developer Intern, ICT Department',
    office: 'Asian Institute of Management',
    duties: [
      'Optimized the institution’s booking system, a 90% improvement in efficiency and overall performance.',
      'Helped design and build a POS system: transaction management, user administration and reporting.',
      'Worked with end users and stakeholders to turn business requirements into technical solutions.',
    ],
  },
  {
    dates: '2024 to 2025',
    position: 'Chief Executive Vice President',
    office: 'MTICS Organization, TUP Taguig',
    url: 'https://www.facebook.com/mticsofficial',
    duties: [
      'Coordinated events, workshops and tech seminars.',
      'Led operational planning for more than 200 student members.',
    ],
  },
  {
    dates: '2024',
    position: 'Student Assistant, Accounting Office',
    office: 'TUP Taguig',
    duties: [
      'Helped digitize physical records, cutting processing time by 40%.',
      'Organized financial records for faster retrieval and better accuracy.',
    ],
  },
  {
    dates: '2022 to 2026',
    position: 'BS Information Technology',
    office: 'Technological University of the Philippines, Taguig',
    duties: [],
  },
];

export const projects = [
  {
    name: 'QRchive',
    art: 'archive',
    about: 'AI-powered thesis archive for storing, organizing and finding student theses.',
    tools: 'Digital archive, AI search',
  },
  {
    name: 'AISaanKa? commuting guide',
    art: 'route',
    about: 'Route planning that works out good routes for commuters in the Philippines.',
    tools: 'React Native, Node.js, PostgreSQL',
    short: 'AISaanKa?',
    uses: ['React Native', 'Node.js', 'PostgreSQL'],
  },
  {
    name: 'E-commerce web applications',
    art: 'store',
    about: 'Several online store builds, front end to back end.',
    tools: 'MERN, Laravel, PHP',
    short: 'E-commerce',
    uses: ['MongoDB', 'Express', 'React', 'Node.js', 'Laravel', 'PHP'],
  },
  {
    name: 'Augmented reality library',
    art: 'library',
    about: 'Scan a book to see its abstract, with library navigation.',
    tools: 'Unity, Blender, C#',
    short: 'AR library',
    uses: ['Unity', 'Blender', 'C#'],
  },
  {
    name: 'Western Bicutan National High School website',
    art: 'school',
    about: 'Public information site for the school.',
    tools: 'JavaScript, CSS',
    short: 'School website',
    uses: ['JavaScript', 'CSS'],
  },
];

export const tools = [
  { group: 'Front end', items: ['HTML', 'CSS', 'JavaScript', 'React', 'React Native'] },
  { group: 'Back end', items: ['Node.js', 'Express', 'Python', 'PHP', 'Laravel'] },
  { group: 'Databases', items: ['MySQL', 'PostgreSQL', 'MongoDB'] },
  { group: 'Data', items: ['Excel', 'Power BI', 'Tableau'] },
  { group: 'Other', items: ['Git', 'VS Code', 'Insomnia', 'Unity', 'Blender'] },
];

export const certificates = [
  { name: 'R for Everyone', issuer: 'Western Sydney University', file: rForEveryone },
  { name: 'Introduction to Generative AI and Prompt Engineering', issuer: 'OpenLearning', file: generativeAI },
];
