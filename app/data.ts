export const socials = {
  github: 'https://github.com/bhavi834',
  linkedin: 'https://www.linkedin.com/in/bhavya-chauhan-b8997b286/',
  email: 'bhavyachauhan3112@gmail.com',
};

/** The order of the sections on the front page. */
export const navLinks = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'stack' },
  { label: 'Research', id: 'research' },
  { label: 'Leadership', id: 'leadership' },
  { label: 'Awards', id: 'achievements' },
  { label: 'Contact', id: 'contact' },
];

/** Sections without a place in the header. The command palette, menu and console still reach them. */
export const moreLinks = [
  { label: 'Education', id: 'education' },
  { label: 'GitHub', id: 'activity' },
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

/** Every figure comes from the resume or a published record. Each links to the detail. */
export const highlights = [
  { id: 'achievements', value: '₹45K', label: 'in hackathon prizes', detail: 'First at Indo-Swiss, second at HPE Synergy' },
  { id: 'research', value: '2', label: 'research records', detail: 'Patent application and IEEE paper' },
  { id: 'experience', value: '2', label: 'internships', detail: 'Grids Apps LLC and ONGC' },
  { id: 'achievements', value: '3×', label: 'Student Excellence Award', detail: '2024, 2025 and 2026' },
  { id: 'leadership', value: '40+', label: 'recruitment drives', detail: 'Supported as Placement Coordinator' },
];

export const about = {
  lead: 'I am a Computer and Communication Engineering student at Manipal University Jaipur, from New Delhi. I build web applications and AI systems, and I research the ideas behind some of them.',
  alongside: 'Alongside the engineering I serve as Vice President of the Student Research Forum, manage business development and internal relations for IAESTE India LC MUJ, and coordinate student placements.',
};

export type Project = {
  id: 'alertlens' | 'safevision' | 'restovyn';
  name: string;
  kind: string;
  role: string;
  summary: string;
  /** One line on my own part, shown on the front page. */
  mine: string;
  /** What the product offers, as its public site describes it. */
  offers?: string[];
  solution: string;
  contributions: string[];
  logo?: string;
  shots: { label: string; src: string; width: number; height: number; alt: string; caption: string }[];
  figures: { value: string; label: string }[];
  problem: string;
  steps: { title: string; detail: string }[];
  stack: Skill[];
  result: string[];
  links: { label: string; href: string }[];
  tags: ProjectTag[];
  study: { decisions: { title: string; detail: string }[]; limits: string[] };
  architecture: { stage: string; nodes: { name: string; detail: string }[] }[];
};

export type ProjectTag = 'ai' | 'fullstack' | 'vision';
export const projectFilters: { id: ProjectTag | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI and ML' },
  { id: 'fullstack', label: 'Full stack' },
  { id: 'vision', label: 'Computer vision' },
];

export const projects: Project[] = [
  {
    id: 'alertlens',
    name: 'AlertLens',
    kind: 'AI-powered alert correlation platform',
    role: 'Team project, Team SpaceX',
    logo: '/projects/alertlens-mark.svg',
    summary: "Turns a flood of alerts into a short list of incidents, ordered by risk.",
    mine: "I built the deduplication and TF-IDF with DBSCAN correlation engine, risk scoring and root cause analysis.",
    solution: "A pipeline that removes repeated alerts, groups related ones with TF-IDF and time-aware DBSCAN, scores each incident and uses a language model to suggest root causes and fixes.",
    contributions: ["Built the real-time deduplication and correlation engine with TF-IDF and time-windowed DBSCAN.", "Implemented risk scoring, historical incident matching and automated root cause analysis.", "Integrated service topology inference, AI-assisted remediation and a copilot with automatic failover."],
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
      { title: 'Remove repeats', detail: 'Matching fingerprints collapse repeated firings.' },
      { title: 'Group related', detail: 'TF-IDF and time distance, clustered with DBSCAN.' },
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
    tags: ['ai', 'fullstack'],
    study: {
      decisions: [
        { title: 'Remove repeats before grouping', detail: 'The same check firing on the same service within five minutes is collapsed into one entry, so grouping works on distinct signals.' },
        { title: 'TF-IDF over a heavier model', detail: 'Alert text is compared with TF-IDF, which is explainable and light enough for a small host.' },
        { title: 'Time counts as much as text', detail: 'DBSCAN adds a time penalty, so look-alike alerts that fired far apart stay in separate incidents.' },
      ],
      limits: ['TF-IDF matches shared vocabulary. It can miss two alerts that describe one failure in different words.'],
    },
    architecture: [
      { stage: 'Input', nodes: [{ name: 'Monitoring alerts', detail: 'Repeated and related alerts arriving from services.' }] },
      { stage: 'FastAPI backend', nodes: [
        { name: 'Deduplication', detail: 'Fingerprints of service, check and time window collapse repeats.' },
        { name: 'Clustering', detail: 'TF-IDF vectors and a time penalty, grouped with DBSCAN.' },
        { name: 'Risk scoring', detail: 'Incidents are scored, ordered and matched with past ones.' },
      ] },
      { stage: 'Language model', nodes: [{ name: 'Groq LLM', detail: 'Summaries, root cause analysis and suggested remediation.' }] },
      { stage: 'Interface', nodes: [{ name: 'React dashboard', detail: 'Overview, deduplication, topology and incident views.' }] },
    ],
  },
  {
    id: 'safevision',
    name: 'SafeVision',
    kind: 'AI-powered hard-hat detection',
    role: 'Personal project',
    logo: '/projects/safevision-mark.png',
    summary: "Finds people and hard hats in images and video, then matches each hat to a head.",
    mine: "I built the YOLOv8 pipeline, the hat to head matching and the web app with history and reports.",
    solution: "Two YOLOv8 models, one for people and a custom one for hard hats, feed a matching step inside a Flask app with saved history and reports.",
    contributions: ["Built the hard-hat detection pipeline with YOLOv8 and person-to-helmet matching.", "Built the web app for image, video and live-feed checks, with history and CSV or PDF reports.", "Kept a person in the loop: unmatched heads are marked Unknown, not as violations."],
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
    tags: ['ai', 'vision'],
    study: {
      decisions: [
        { title: 'Two detectors, one job each', detail: 'YOLOv8 finds people and a custom YOLOv8 model finds hard hats.' },
        { title: 'A hat has to be on a head', detail: 'Hats are matched to heads. Each person is marked Compliant or Unknown rather than assumed to be breaking a rule.' },
        { title: 'A person has the last word', detail: 'Results are saved with history and CSV or PDF reports so they can be checked.' },
      ],
      limits: ['The model is not yet field-validated.', 'It detects hard hats only.'],
    },
    architecture: [
      { stage: 'Input', nodes: [
        { name: 'Image or video', detail: 'Uploaded files.' },
        { name: 'Live feed', detail: 'Webcam or CCTV.' },
      ] },
      { stage: 'Detection', nodes: [
        { name: 'Person detector', detail: 'YOLOv8 locates each person in the frame.' },
        { name: 'Hard hat detector', detail: 'A custom YOLOv8 model detects the hats.' },
        { name: 'Head matching', detail: 'Hats are matched to heads to mark each person Compliant or Unknown.' },
      ] },
      { stage: 'Flask web app', nodes: [
        { name: 'History and reports', detail: 'Saved sessions with CSV and PDF export.' },
        { name: 'Human review', detail: 'A person checks the results.' },
      ] },
    ],
  },
  {
    id: 'restovyn',
    name: 'RESTOVYN',
    kind: 'Multi-tenant restaurant management SaaS',
    role: 'Professional contribution',
    summary: "One platform for billing, reservations, stock and orders, shared by many restaurants.",
    mine: "I worked on parts of the platform, including payment workflows, customer accounts, guest checkout and kitchen order flow.",
    offers: ['QR code menu and contactless ordering', 'Point of sale and billing', 'Kitchen display', 'Inventory management', 'Table reservations', 'English and Arabic'],
    solution: "A multi-tenant Laravel application covering point of sale, reservations, inventory and order management.",
    contributions: ["Contributed to the platform as part of professional work. The code and internal details are not public.", "Areas covered by my resume: payment workflows, customer accounts, guest checkout and kitchen order flow."],
    logo: '/projects/restovyn-mark.webp',
    shots: [
      { label: 'Public website', src: '/projects/restovyn-site.webp', width: 1200, height: 646, alt: 'The public RESTOVYN website, headed The Restaurant Operating System Built to Scale', caption: 'The public marketing page at restovyn.com. The product and its branding belong to their owners.' },
    ],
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
      { label: 'Visit website', href: 'https://restovyn.com/' },
    ],
    tags: ['fullstack'],
    study: {
      decisions: [
        { title: 'One platform, many restaurants', detail: 'A multi-tenant application, so restaurants share the platform.' },
        { title: 'Laravel at the centre', detail: 'Livewire and Blade render the interface, with Vue and Alpine for interaction.' },
        { title: 'Built for different markets', detail: 'Customizable themes, multilingual and right-to-left layouts, and automated testing.' },
      ],
      limits: ['A professional contribution. The code and internal details are not public.'],
    },
    architecture: [
      { stage: 'People', nodes: [
        { name: 'Customers', detail: 'Reserve a table or order, signed in or as a guest.' },
        { name: 'Restaurant staff', detail: 'Work from dashboards, inventory and the kitchen view.' },
      ] },
      { stage: 'Laravel application', nodes: [
        { name: 'Reservations and orders', detail: 'Bookings, orders and point of sale.' },
        { name: 'Payments', detail: 'Payment workflows handle the transaction.' },
        { name: 'Kitchen and inventory', detail: 'Orders reach the kitchen and stock is tracked.' },
      ] },
      { stage: 'Data', nodes: [{ name: 'MySQL or MariaDB', detail: 'The application database.' }] },
    ],
  },
];

export type DocumentPages = { name: string; file?: string; pages: { src: string; width: number; height: number }[] };

export const resume: DocumentPages = { name: 'resume', file: '/Bhavya-Chauhan-Resume.pdf', pages: [{ src: '/resume/page-1.webp', width: 993, height: 1404 }] };

/** Local copies of the certificates, with the university roll number blanked out. */
const scan = (file: string, upright = false) => ({ src: `/certificates/${file}.webp`, width: upright ? 708 : 1000, height: upright ? 1000 : 707 });
const certificates = {
  grids: { name: 'internship certificate', pages: [scan('grids-apps-internship', true)] },
  ongc: { name: 'internship certificate', pages: [scan('ongc-internship', true)] },
  hpe: { name: 'certificate of achievement', pages: [scan('hpe-synergy-2026')] },
  excellence: { name: 'excellence certificates, 2025', pages: [scan('student-excellence-1'), scan('student-excellence-2')] },
} satisfies Record<string, DocumentPages>;

export type ResearchItem = {
  id: string;
  short: string;
  status: string;
  title: string;
  summary: string;
  facts: { label: string; value: string; copy?: boolean }[];
  abstract: string;
  tags: string[];
  method: { title: string; detail: string }[];
  timeline: { when: string; what: string }[];
  citation: { text: string; apa: string; bibtex: string };
  preview?: DocumentPages;
  links: { label: string; href: string }[];
};

export const doi = '10.1109/GCON69192.2026.11648915';

export const research: ResearchItem[] = [
  {
    id: 'patent',
    short: 'Patent',
    status: 'Published Patent Application',
    summary: 'A method for stock trend prediction that first removes price spikes, reads candlestick patterns, adds financial fundamentals such as price-to-earnings and revenue growth, then combines an LSTM network with a Random Forest. It is designed to give steadier predictions for investors with different profiles. The application is published and no patent has been granted.',
    title: 'Trend Prediction in Stock Market Using Spike Removal, Candlestick Patterns, and Financial Fundamentals for Investor Profiling',
    facts: [
      { label: 'Application number', value: '202611046513 A', copy: true },
      { label: 'Filed', value: '11 April 2026' },
      { label: 'Published', value: '22 May 2026' },
      { label: 'Inventors', value: 'Bhavya Chauhan and Dr Vaishali' },
      { label: 'Applicant', value: 'Manipal University Jaipur' },
    ],
    abstract: 'The present invention relates to a system and a method for predicting stock market trends using a hybrid machine learning framework integrating data preprocessing, technical pattern analysis, and financial fundamentals. The method comprises acquiring raw stock price data and applying spike removal techniques to eliminate noise and anomalies, thereby improving data quality. Technical features are extracted through the identification of candlestick patterns to capture short-term market behavior. These features are combined with financial indicators including price-to-earnings ratio, earnings per share, revenue growth, and market sentiment, to construct comprehensive input profiles. A hybrid predictive model is implemented, comprising a Long Short-Term Memory (LSTM) neural network for temporal sequence learning and a Random Forest regressor for modeling non-linear relationships. The outputs of the models are integrated to enhance prediction accuracy and reduce forecasting error. The system provides stable and reliable trend predictions, enabling informed investment decision-making across diverse investor profiles.',
    tags: ['Stock trend prediction', 'LSTM', 'Random Forest', 'Candlestick patterns', 'Financial fundamentals'],
    method: [
      { title: 'Clean the signal', detail: 'Spike removal takes noise and anomalies out of raw price data.' },
      { title: 'Read the pattern', detail: 'Candlestick patterns describe short-term market behaviour.' },
      { title: 'Add fundamentals', detail: 'Price-to-earnings, earnings per share, revenue growth and sentiment complete each profile.' },
      { title: 'Combine models', detail: 'An LSTM learns the sequence, a Random Forest the non-linear relationships, and their outputs are integrated.' },
    ],
    timeline: [{ when: '11 April 2026', what: 'Application filed' }, { when: '22 May 2026', what: 'Published in the Patent Office Journal' }],
    citation: {
      text: 'B. Chauhan and Vaishali, "Trend Prediction in Stock Market Using Spike Removal, Candlestick Patterns, and Financial Fundamentals for Investor Profiling," Indian Patent Application 202611046513 A, published 22 May 2026.',
      apa: 'Chauhan, B., & Vaishali. (2026). Trend prediction in stock market using spike removal, candlestick patterns, and financial fundamentals for investor profiling (Indian Patent Application No. 202611046513 A).',
      bibtex: '@misc{chauhan2026trend,\n  author = {Chauhan, Bhavya and Vaishali},\n  title = {Trend Prediction in Stock Market Using Spike Removal, Candlestick Patterns, and Financial Fundamentals for Investor Profiling},\n  howpublished = {Indian Patent Application 202611046513 A},\n  year = {2026},\n  note = {Published 22 May 2026}\n}',
    },
    preview: { name: 'patent journal page', file: '/research/patent-202611046513.pdf', pages: [{ src: '/research/patent-202611046513-1.webp', width: 935, height: 1210 }] },
    links: [{ label: 'View Patent', href: '/research/patent-202611046513.pdf' }],
  },
  {
    id: 'ieee-paper',
    short: 'IEEE paper',
    status: 'IEEE Conference Paper',
    summary: 'Federated learning for autonomous vehicles, paired with fluid antennas that reshape to improve the uplink while models are sent. Simulated with SUMO, NS-3 and TensorFlow and tried on a Raspberry Pi prototype, the abstract reports higher accuracy, lower latency and better energy efficiency than static antennas.',
    title: 'Federated Learning with Dynamic Fluid Antennas for Real-Time Edge AI in Autonomous Vehicles',
    facts: [
      { label: 'Conference', value: 'IEEE GCON 2026 (IEEE Guwahati Subsection Conference)' },
      { label: 'Authors', value: 'Rishit Agnihotri, Bhavya Chauhan and Amit Chaurasia' },
      { label: 'DOI', value: doi, copy: true },
    ],
    abstract: 'In the current paper, one of the solutions to the problem is suggested: the combination of federated learning (FL) and dynamic fluid antenna (FA) to provide reliable, low-latency, and privacy-preserving edge intelligence in autonomous vehicle (AV) networks. The main aim is to improve FL convergence and communication efficiency in highly dynamic wireless vehicular conditions. To guarantee this, every vehicle will have a reconfigurable fluid antenna that will change its geometry to achieve maximum uplink signal-to-noise ratio (SNR) when transmitting the model. The given framework is deployed with the help of SUMO, NS-3, and TensorFlow and hardware tested with the help of a Raspberry Pi-based microfluidic antenna prototype. The experimental findings indicate that it is 4.5% more accurate on the global model, 18% lesser in communication latency and 14% more energy-efficient than the static antenna baselines. Moreover, the addition of the concept of differential privacy (ε = 0.8) and the concept of spatial diversity created by the antenna does not decrease the accuracy of the membership inference attack by 64.2% to 57.4%. The new direction of adaptive federated learning of intelligent transportation systems through wireless awareness is proposed in the system.',
    tags: ['Federated learning', 'Fluid antennas', 'Edge AI', 'Autonomous vehicles', 'Differential privacy'],
    method: [
      { title: 'Learn on the vehicle', detail: 'Federated learning trains a shared model without collecting raw data from vehicles.' },
      { title: 'Reshape the antenna', detail: 'A fluid antenna changes geometry to raise the uplink signal-to-noise ratio while the model is sent.' },
      { title: 'Simulate and prototype', detail: 'Built with SUMO, NS-3 and TensorFlow, and tested with a Raspberry Pi-based antenna prototype.' },
      { title: 'Compare', detail: 'The abstract reports 4.5% higher global model accuracy, 18% lower latency and 14% better energy efficiency than static antennas.' },
    ],
    timeline: [{ when: '2026', what: 'Published in the proceedings of IEEE GCON 2026' }],
    citation: {
      text: 'R. Agnihotri, B. Chauhan and A. Chaurasia, "Federated Learning with Dynamic Fluid Antennas for Real-Time Edge AI in Autonomous Vehicles," 2026 IEEE Guwahati Subsection Conference (GCON), 2026, doi: 10.1109/GCON69192.2026.11648915.',
      apa: 'Agnihotri, R., Chauhan, B., & Chaurasia, A. (2026). Federated learning with dynamic fluid antennas for real-time edge AI in autonomous vehicles. In 2026 IEEE Guwahati Subsection Conference (GCON). https://doi.org/10.1109/GCON69192.2026.11648915',
      bibtex: '@inproceedings{agnihotri2026federated,\n  author = {Agnihotri, Rishit and Chauhan, Bhavya and Chaurasia, Amit},\n  title = {Federated Learning with Dynamic Fluid Antennas for Real-Time Edge AI in Autonomous Vehicles},\n  booktitle = {2026 IEEE Guwahati Subsection Conference (GCON)},\n  year = {2026},\n  doi = {10.1109/GCON69192.2026.11648915}\n}',
    },
    links: [
      { label: 'View Publication', href: `https://doi.org/${doi}` },
    ],
  },
];

export const experience = [
  {
    organization: 'grid' as const,
    company: 'Grids Apps LLC',
    role: 'Software Development Intern',
    tech: ['Next.js', 'React', 'Laravel', 'REST APIs', 'SQL'],
    dates: 'June 2026 to July 2026',
    months: [6, 7, 2026],
    location: 'Remote',
    points: [
      'Engineered frontend modules with Next.js and React for a multi-tenant CMS, integrating Laravel REST APIs and SQL queries for CRUD and content management workflows.',
      'Optimized API integrations, frontend rendering and state management to improve performance.',
      'Worked with development teams on debugging, feature enhancements and end-to-end integration.',
    ],
    certificate: certificates.grids,
  },
  {
    organization: 'ongc' as const,
    company: 'ONGC Ltd',
    role: 'SAP ABAP Intern',
    tech: ['SAP ABAP', 'Module Pool (Dynpro)', 'Open SQL', 'ALV reports', 'Adobe PDF forms'],
    dates: 'June 2025 to July 2025',
    months: [6, 7, 2025],
    location: 'New Delhi, on-site',
    points: [
      'Developed an EMD (Earnest Money Deposit) Management System for Project ICE using SAP ABAP, Module Pool (Dynpro) and Open SQL.',
      'Built data entry screens with validations, database operations and transaction management for EMD tracking, vendor management and tender processing.',
      'Created ALV reports and Adobe PDF forms to improve reporting visibility.',
    ],
    certificate: certificates.ongc,
  },
];

export const skillGroups: { title: string; skills: Skill[] }[] = [
  { title: 'Programming languages', skills: [tech.python, tech.typescript, tech.javascript, tech.java, tech.cpp, tech.c, tech.php, { name: 'SQL' }] },
  { title: 'Frontend', skills: [tech.react, tech.next, tech.vue, tech.alpine, tech.tailwind, tech.html, tech.vite] },
  { title: 'Backend', skills: [tech.node, tech.flask, tech.fastapi, tech.laravel, { name: 'REST APIs' }] },
  { title: 'Artificial intelligence', skills: [{ name: 'YOLOv8' }, tech.opencv, { name: 'NLP' }, { name: 'LLMs' }, { name: 'RAG' }, { name: 'Explainable AI' }] },
  { title: 'Machine learning', skills: [tech.pytorch, tech.sklearn, tech.numpy, { name: 'TF-IDF' }, { name: 'DBSCAN' }] },
  { title: 'Databases', skills: [tech.mongodb, tech.mysql] },
  { title: 'Enterprise', skills: [{ name: 'SAP ABAP' }] },
  { title: 'Developer tools', skills: [tech.git, { name: 'GitHub' }, tech.postman] },
  { title: 'Cloud and deployment', skills: [tech.vercel] },
  { title: 'Foundations', skills: [{ name: 'Data structures & algorithms' }, { name: 'OOP' }, { name: 'DBMS' }, { name: 'Operating systems' }, { name: 'Computer networks' }] },
];

/** Every placing is backed by a certificate or a published post. Dates appear only where one is printed. */
export const hackathons: { place: string; title: string; event: string; when: string; detail: string; certificate?: DocumentPages; post?: string }[] = [
  { place: '1st', title: 'Research Commit for Good', event: 'Indo-Swiss hackathon', when: '2026', detail: 'Won first place and a ₹15,000 prize.', post: 'https://lnkd.in/p/gHyjPyjd' },
  { place: '2nd', title: 'HPE Synergy 2026 Hackathon', event: 'Innovation and Career Summit at Manipal University Jaipur, with HPE', when: '30 and 31 July 2026', detail: 'Placed second with Team SpaceX, winning a ₹30,000 cash prize.', certificate: certificates.hpe },
];

export const achievements: { key: string; title: string; detail: string; certificate: DocumentPages }[] = [
  { key: '3×', title: 'Student Excellence Award', detail: 'Recognized in 2024, 2025 and 2026 for academics and contributions.', certificate: certificates.excellence },
];

/** Course certificates, kept together as one collection. */
export const certifications = [
  { title: 'Cisco Networking Academy, 2026', detail: 'Course certifications', href: 'https://drive.google.com/drive/folders/1WZOMS2wTKLY9vayt6_W95bUfm9iZeEh2' },
  { title: 'Professional courses', detail: 'Coursera, IBM, Microsoft and other platforms', href: 'https://drive.google.com/drive/folders/189JBIMmpF610cYbrOPdIbzodfQOVA86T?usp=sharing' },
];

export const leadership: { organization: 'srf' | 'iaeste' | 'manipal'; role: string; place: string; detail: string }[] = [
  {
    organization: 'srf',
    role: 'Vice President',
    place: 'Student Research Forum, Directorate of Research, Manipal University Jaipur',
    detail: 'Appointed Vice President of the university’s student forum for research, which sits under the Directorate of Research.',
  },
  {
    organization: 'iaeste',
    role: 'Business Development and Internal Relations Manager',
    place: 'IAESTE India LC MUJ',
    detail: 'Led international exchange initiatives, built global and corporate partnerships, coordinated speakers and strengthened cross-border student opportunities.',
  },
  {
    organization: 'manipal',
    role: 'Student Placement Coordinator',
    place: 'Manipal University Jaipur',
    detail: 'Coordinate between students and recruiters, managing communication and interview processes. Supported 40+ recruitment drives to date.',
  },
];

export const education = [
  { school: 'Manipal University Jaipur', course: 'Bachelor’s in Computer and Communication Engineering', years: '2023 to 2027', score: 'CGPA 7.95 / 10' },
  { school: 'Mata Kasturi Devi Sr. Sec. Public School, New Delhi', course: 'Upper secondary education', years: '2022 to 2023', score: '75.6%' },
  { school: 'The Tonsbridge School, Dehradun', course: 'Lower secondary school', years: '2020 to 2021', score: '91.8%' },
];
