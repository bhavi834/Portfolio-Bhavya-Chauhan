export const socials = {
  github: 'https://github.com/bhavi834',
  linkedin: 'https://www.linkedin.com/in/bhavya-chauhan-b8997b286/',
  email: 'bhavyachauhan3112@gmail.com',
};

export const navLinks = [
  { label: 'Projects', id: 'projects' },
  { label: 'Research', id: 'research' },
  { label: 'Experience', id: 'experience' },
  { label: 'Stack', id: 'stack' },
  { label: 'Achievements', id: 'achievements' },
  { label: 'Leadership', id: 'leadership' },
  { label: 'Education', id: 'education' },
  { label: 'Contact', id: 'contact' },
];

export type Skill = { name: string; icon?: string };

const tech = {
  python: { name: 'Python', icon: 'python' },
  java: { name: 'Java', icon: 'java' },
  c: { name: 'C', icon: 'c' },
  cpp: { name: 'C++', icon: 'cplusplus' },
  javascript: { name: 'JavaScript', icon: 'javascript' },
  typescript: { name: 'TypeScript', icon: 'typescript' },
  react: { name: 'React', icon: 'react' },
  next: { name: 'Next.js', icon: 'nextjs' },
  node: { name: 'Node.js', icon: 'nodejs' },
  flask: { name: 'Flask', icon: 'flask' },
  fastapi: { name: 'FastAPI', icon: 'fastapi' },
  tailwind: { name: 'Tailwind CSS', icon: 'tailwindcss' },
  html: { name: 'HTML', icon: 'html5' },
  php: { name: 'PHP', icon: 'php' },
  laravel: { name: 'Laravel', icon: 'laravel' },
  vite: { name: 'Vite', icon: 'vitejs' },
  mongodb: { name: 'MongoDB', icon: 'mongodb' },
  mysql: { name: 'MySQL', icon: 'mysql' },
  git: { name: 'Git', icon: 'git' },
  postman: { name: 'Postman', icon: 'postman' },
  vercel: { name: 'Vercel', icon: 'vercel' },
  pytorch: { name: 'PyTorch', icon: 'pytorch' },
  opencv: { name: 'OpenCV', icon: 'opencv' },
  numpy: { name: 'NumPy', icon: 'numpy' },
  sklearn: { name: 'Scikit-learn', icon: 'scikitlearn' },
  vue: { name: 'Vue.js', icon: 'vuejs' },
  alpine: { name: 'Alpine.js', icon: 'alpinejs' },
} satisfies Record<string, Skill>;

export const marqueeRows: Skill[][] = [
  [tech.python, tech.typescript, tech.javascript, tech.react, tech.next, tech.node, tech.php, tech.laravel, tech.tailwind, tech.java, tech.cpp, tech.c, tech.html, tech.vite],
  [tech.pytorch, tech.opencv, tech.sklearn, tech.numpy, tech.fastapi, tech.flask, tech.mongodb, tech.mysql, tech.git, tech.postman, tech.vercel],
];

export const stats = [
  { value: '2', label: 'Internships', detail: 'Grid Apps LLC and ONGC' },
  { value: '₹45K', label: 'Hackathon prizes', detail: 'One 1st place, one 2nd place' },
  { value: '3×', label: 'Student Excellence Award', detail: '2024, 2025 and 2026' },
  { value: '40+', label: 'Recruitment drives', detail: 'Supported as Placement Coordinator' },
  { value: '7.95', label: 'CGPA out of 10', detail: 'Manipal University Jaipur' },
];

export type Project = {
  id: 'alertlens' | 'safevision' | 'restovyn';
  name: string;
  kind: string;
  role: string;
  logo?: string;
  shots: { label: string; src: string; width: number; height: number; alt: string; caption: string }[];
  figures: { value: string; label: string }[];
  problem: string;
  steps: { title: string; detail: string }[];
  stack: Skill[];
  result: string[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: 'alertlens',
    name: 'AlertLens',
    kind: 'AI-powered alert correlation platform',
    role: 'Team project, Team SpaceX',
    logo: '/projects/alertlens-mark.svg',
    shots: [
      { label: 'Overview', src: '/projects/alertlens-overview.webp', width: 1440, height: 900, alt: 'AlertLens overview showing raw alerts reduced to unique signals and incidents', caption: 'The live demo with its Loghub BGL log dataset loaded.' },
      { label: 'Deduplication', src: '/projects/alertlens-dedup.webp', width: 1440, height: 900, alt: 'AlertLens deduplication table listing repeated alerts collapsed by fingerprint', caption: 'Repeated alerts collapsed into one entry each.' },
      { label: 'Topology', src: '/projects/alertlens-topology.webp', width: 1440, height: 900, alt: 'AlertLens service dependency graph with critical services marked', caption: 'Service dependencies inferred from the incidents.' },
      { label: 'Incidents', src: '/projects/alertlens-incidents.webp', width: 1440, height: 900, alt: 'AlertLens incident list ordered by risk score', caption: 'Incidents ordered by risk.' },
    ],
    figures: [
      { value: '91.7%', label: 'Incident detection accuracy' },
      { value: '91.4%', label: 'Cluster purity' },
    ],
    problem: 'One fault can set off many alerts at once. Teams have to work out which alerts repeat, which belong together and which to handle first.',
    steps: [
      { title: 'Alerts arrive', detail: 'Incoming alerts are processed in real time.' },
      { title: 'Remove repeats', detail: 'TF-IDF compares alert text to find duplicates.' },
      { title: 'Group related', detail: 'DBSCAN clusters alerts that occur close in time.' },
      { title: 'Score the risk', detail: 'Incidents are scored and matched with past ones.' },
      { title: 'Explain and fix', detail: 'Root cause analysis and AI-suggested remediation.' },
    ],
    stack: [tech.python, tech.fastapi, tech.sklearn, { name: 'TF-IDF' }, { name: 'DBSCAN' }, tech.react, { name: 'Groq LLM' }],
    result: [
      '2nd place at the HPE Synergy 2026 Hackathon with Team SpaceX, winning ₹30,000.',
    ],
    links: [
      { label: 'Team GitHub', href: 'https://github.com/Aditya0105singh/HPE--HACKATHON-ALERT-CORRELATION-DEDUPLICATION' },
      { label: 'Live demo', href: 'https://hpe-hackathon-alert-correlation-ded-eta.vercel.app/' },
    ],
  },
  {
    id: 'safevision',
    name: 'SafeVision',
    kind: 'AI-powered hard-hat detection',
    role: 'Personal project',
    logo: '/projects/safevision-mark.png',
    shots: [
      { label: 'Detection', src: '/projects/safevision.webp', width: 714, height: 515, alt: 'A photo of two seated construction workers, shown beside the processed copy with boxes around each person and hard hat', caption: 'Original and processed image. Photo: David Falconer, 1973, U.S. National Archives, public domain.' },
      { label: 'Reports', src: '/projects/safevision-reports.webp', width: 1189, height: 834, alt: 'SafeVision reports screen listing saved sessions with CSV and PDF export and a note on model limits', caption: 'Saved sessions with CSV and PDF export, from the project repository.' },
    ],
    figures: [{ value: '83.8%', label: 'Hard hats marked Compliant on a held-out test' }],
    problem: 'Checking by eye that everyone on a site is wearing a hard hat is slow, and it is easy to miss someone.',
    steps: [
      { title: 'Add footage', detail: 'An image, video, webcam or CCTV feed.' },
      { title: 'Find people', detail: 'YOLOv8 locates each person in the frame.' },
      { title: 'Find hard hats', detail: 'A custom YOLOv8 model detects the hats.' },
      { title: 'Match to heads', detail: 'Each person is marked Compliant or Unknown.' },
      { title: 'Human review', detail: 'Results are saved for checking and reports.' },
    ],
    stack: [tech.python, { name: 'YOLOv8' }, tech.opencv, tech.pytorch, tech.numpy, tech.flask],
    result: [
      'A working web app for images, video and live feeds, with history and CSV or PDF reports.',
      'The model is not yet field-validated, so a person checks the results.',
    ],
    links: [],
  },
  {
    id: 'restovyn',
    name: 'RESTOVYN',
    kind: 'Multi-tenant restaurant management SaaS',
    role: 'Professional contribution',
    shots: [],
    figures: [],
    problem: 'Restaurants juggle billing, table bookings, stock and orders. RESTOVYN brings them into one platform that many restaurants can share.',
    steps: [
      { title: 'Book or order', detail: 'Customers reserve a table or place an order.' },
      { title: 'Check out', detail: 'Signed in with an account, or as a guest.' },
      { title: 'Pay', detail: 'Payment workflows handle the transaction.' },
      { title: 'Kitchen', detail: 'The order reaches the kitchen.' },
      { title: 'Manage', detail: 'Staff track inventory and dashboards.' },
    ],
    stack: [tech.php, tech.laravel, { name: 'Livewire' }, { name: 'Blade' }, tech.vue, tech.alpine, tech.tailwind, tech.vite, { name: 'MySQL / MariaDB', icon: 'mysql' }, { name: 'PHPUnit' }],
    result: [
      'Contributed to the platform, live at restovyn.com, which covers POS, reservations, inventory and order management.',
      'The platform includes customizable themes, multilingual and right-to-left layouts, and automated testing.',
    ],
    links: [
      { label: 'Live site', href: 'https://restovyn.com/' },
    ],
  },
];

export type ResearchItem = {
  id: string;
  short: string;
  status: string;
  title: string;
  facts: { label: string; value: string; copy?: boolean }[];
  preview: { file: string; name: string; pages: number; width: number; height: number };
  links: { label: string; href: string }[];
};

export const doi = '10.1109/GCON69192.2026.11648915';

export const research: ResearchItem[] = [
  {
    id: 'patent',
    short: 'Patent',
    status: 'Published Patent Application',
    title: 'Trend Prediction in Stock Market Using Spike Removal, Candlestick Patterns, and Financial Fundamentals for Investor Profiling',
    facts: [
      { label: 'Application number', value: '202611046513 A', copy: true },
      { label: 'Filed', value: '11 April 2026' },
      { label: 'Published', value: '22 May 2026' },
      { label: 'Inventors', value: 'Bhavya Chauhan and Dr Vaishali' },
      { label: 'Applicant', value: 'Manipal University Jaipur' },
    ],
    preview: { file: 'patent-202611046513', name: 'patent journal page', pages: 1, width: 935, height: 1210 },
    links: [{ label: 'View Patent', href: '/research/patent-202611046513.pdf' }],
  },
  {
    id: 'ieee-paper',
    short: 'IEEE paper',
    status: 'IEEE Conference Paper',
    title: 'Federated Learning with Dynamic Fluid Antennas for Real-Time Edge AI in Autonomous Vehicles',
    facts: [
      { label: 'Conference', value: 'IEEE GCON 2026 (IEEE Guwahati Subsection Conference)' },
      { label: 'Authors', value: 'Rishit Agnihotri, Bhavya Chauhan and Amit Chaurasia' },
      { label: 'DOI', value: doi, copy: true },
    ],
    preview: { file: 'gcon2026-fluid-antennas', name: 'conference paper manuscript', pages: 6, width: 910, height: 1287 },
    links: [
      { label: 'View Publication', href: `https://doi.org/${doi}` },
      { label: 'View Document', href: '/research/gcon2026-fluid-antennas.pdf' },
    ],
  },
];

export const experience = [
  {
    organization: 'grid' as const,
    company: 'Grid Apps LLC',
    role: 'Software Development Intern',
    dates: 'June 2026 to July 2026',
    location: 'Remote',
    points: [
      'Engineered frontend modules with Next.js and React for a multi-tenant CMS, integrating Laravel REST APIs and SQL queries for CRUD and content management workflows.',
      'Optimized API integrations, frontend rendering and state management to improve performance.',
      'Worked with development teams on debugging, feature enhancements and end-to-end integration.',
    ],
    certificate: 'https://drive.google.com/file/d/1lmkOPfaXylncvaQiZQBTL9Okwph4rscZ/view?usp=sharing',
  },
  {
    organization: 'ongc' as const,
    company: 'ONGC Ltd',
    role: 'SAP ABAP Intern',
    dates: 'June 2025 to July 2025',
    location: 'New Delhi, on-site',
    points: [
      'Developed an EMD (Earnest Money Deposit) Management System for Project ICE using SAP ABAP, Module Pool (Dynpro) and Open SQL.',
      'Built data entry screens with validations, database operations and transaction management for EMD tracking, vendor management and tender processing.',
      'Created ALV reports and Adobe PDF forms to improve reporting visibility.',
    ],
    certificate: 'https://drive.google.com/file/d/1PSjVWhJc7LPyEGNgHVZ6IM7j4KETIRY5/view?usp=sharing',
  },
];

export const skillGroups: { title: string; skills: Skill[] }[] = [
  { title: 'Languages', skills: [tech.python, tech.java, tech.c, tech.cpp, { name: 'SQL' }, tech.php] },
  { title: 'Full-stack', skills: [tech.react, tech.next, tech.node, tech.flask, tech.fastapi, tech.laravel, tech.tailwind, tech.javascript, tech.typescript, tech.html, tech.vite, { name: 'REST APIs' }] },
  { title: 'AI & machine learning', skills: [{ name: 'YOLOv8' }, tech.opencv, tech.pytorch, tech.sklearn, tech.numpy, { name: 'NLP' }, { name: 'LLMs' }, { name: 'RAG' }, { name: 'Explainable AI' }] },
  { title: 'Databases & tools', skills: [tech.mongodb, tech.mysql, tech.git, { name: 'GitHub' }, tech.postman, tech.vercel, { name: 'SAP ABAP' }] },
  { title: 'Foundations', skills: [{ name: 'Data structures & algorithms' }, { name: 'OOP' }, { name: 'DBMS' }, { name: 'Operating systems' }, { name: 'Computer networks' }] },
];

export const achievements = [
  { key: '1st', title: 'Indo-Swiss Research Commit for Good 2026', detail: 'Hackathon win with a ₹15,000 prize.', href: 'https://lnkd.in/p/gHyjPyjd' },
  { key: '2nd', title: 'HPE Synergy 2026 Hackathon', detail: 'Placed second with Team SpaceX, winning a ₹30,000 cash prize.', href: 'https://drive.google.com/file/d/13pECgXVZq-zTrOqCvgGL-jzXDc5oCwFz/view?usp=sharing' },
  { key: '3×', title: 'Student Excellence Award', detail: 'Recognized in 2024, 2025 and 2026 for academics and contributions.', href: 'https://drive.google.com/file/d/1J6aZ5dNmpQXTzsaCyLzWvk7z33Y6Qhp-/view' },
  { key: 'Cisco', title: 'Cisco Networking Academy, 2026', detail: 'Course certifications.', href: 'https://drive.google.com/drive/folders/1WZOMS2wTKLY9vayt6_W95bUfm9iZeEh2' },
  { key: 'Courses', title: 'Professional courses', detail: 'Certifications across Coursera, IBM, Microsoft and other platforms.', href: 'https://drive.google.com/drive/folders/189JBIMmpF610cYbrOPdIbzodfQOVA86T?usp=sharing' },
];

export const leadership: { organization: 'srf' | 'iaeste' | 'manipal'; role: string; place: string; detail?: string }[] = [
  {
    organization: 'srf',
    role: 'Vice President',
    place: 'Student Research Forum (SRF), Directorate of Research, Manipal University Jaipur',
  },
  {
    organization: 'iaeste',
    role: 'Business Development and Internal Relations Manager',
    place: 'IAESTE India LC MUJ',
    detail: 'Led international exchange initiatives, established global and corporate partnerships, coordinated speaker collaborations, and strengthened cross-border relations and student opportunities.',
  },
  {
    organization: 'manipal',
    role: 'Student Placement Coordinator',
    place: 'Manipal University Jaipur',
    detail: 'Coordinate placement activities between students and recruiters, managing communication and interview processes. Supported 40+ recruitment drives to date.',
  },
];

export const education = [
  { school: 'Manipal University Jaipur', course: 'Bachelor’s in Computer and Communication Engineering', years: '2023 to 2027', score: 'CGPA 7.95 / 10' },
  { school: 'Mata Kasturi Devi Sr. Sec. Public School, New Delhi', course: 'Upper secondary education', years: '2022 to 2023', score: '75.6%' },
  { school: 'The Tonsbridge School, Dehradun', course: 'Lower secondary school', years: '2020 to 2021', score: '91.8%' },
];
