/**
 * FALLBACK DATA LAYER - USED IF MONGODB IS OFFLINE
 * Ensures portfolio website is 100% functional out-of-the-box in any environment.
 */

const fallbackProfile = {
  name: 'Piyush Kumar Singh',
  headline: 'Full Stack Developer | Backend Specialist | AI & Scalable Systems',
  shortBio:
    'Full Stack Developer and AI/ML practitioner building scalable, AI-enabled web applications, real-time systems, and intelligent platforms.',
  longBio:
    'Experienced Full Stack Developer, Backend Specialist, and AI/ML Practitioner with a passion for designing high-performance REST APIs, real-time event-driven architectures, RAG pipelines, and Agentic AI systems. Team Lead of Team Technovative with a track record of winning international hackathons and delivering software solutions across smart cities, healthcare, and environmental sustainability.',
  location: 'Bangalore, India',
  email: 'piyushm232103@gmail.com',
  phone: '8953094338',
  availability: 'Available for Full-time Roles & High-Impact Projects',
  github: 'https://github.com/Piyush9940',
  linkedin: 'https://linkedin.com/in/piyush-ksingh-b57426272',
  resumeUrl: '#',
};

const fallbackSections = [
  { name: 'hero', slug: 'hero', title: 'Hero Section', enabled: true, order: 1, showOnHomepage: true },
  { name: 'about', slug: 'about', title: 'About Piyush', subtitle: 'Background & Focus', enabled: true, order: 2, showOnHomepage: true },
  { name: 'statistics', slug: 'statistics', title: 'Key Metrics', enabled: true, order: 3, showOnHomepage: true },
  { name: 'skills', slug: 'skills', title: 'Technical Stack', subtitle: 'Skills & Proficiencies', enabled: true, order: 4, showOnHomepage: true },
  { name: 'expertise', slug: 'expertise', title: 'System Architecture', subtitle: 'Pipeline & Dataflow', enabled: true, order: 5, showOnHomepage: true },
  { name: 'experience', slug: 'experience', title: 'Leadership & Work', subtitle: 'Team Technovative', enabled: true, order: 6, showOnHomepage: true },
  { name: 'projects', slug: 'projects', title: 'Featured Projects', subtitle: 'Built with Precision', enabled: true, order: 7, showOnHomepage: true },
  { name: 'achievements', slug: 'achievements', title: 'Awards & Recognition', enabled: true, order: 8, showOnHomepage: true },
  { name: 'hackathons', slug: 'hackathons', title: 'Hackathon Track Record', enabled: true, order: 9, showOnHomepage: true },
  { name: 'education', slug: 'education', title: 'Education', enabled: true, order: 10, showOnHomepage: true },
  { name: 'certifications', slug: 'certifications', title: 'Certifications', enabled: false, order: 11, showOnHomepage: false },
  { name: 'services', slug: 'services', title: 'What I Build', enabled: false, order: 12, showOnHomepage: false },
  { name: 'blog', slug: 'blog', title: 'Technical Articles', enabled: false, order: 13, showOnHomepage: false },
  { name: 'research', slug: 'research', title: 'Research & Writing', enabled: false, order: 14, showOnHomepage: false },
  { name: 'opensource', slug: 'opensource', title: 'Open Source', enabled: false, order: 15, showOnHomepage: false },
  { name: 'testimonials', slug: 'testimonials', title: 'Testimonials', enabled: false, order: 16, showOnHomepage: false },
  { name: 'contact', slug: 'contact', title: 'Get In Touch', subtitle: 'Let us build something great', enabled: true, order: 17, showOnHomepage: true },
];

const fallbackProjects = [
  {
    _id: 'proj-1',
    title: 'AI-Enabled Smart Traffic Monitoring System',
    slug: 'ai-smart-traffic-monitoring-system',
    shortDescription:
      'Real-time traffic intelligence platform with a PyTorch computer vision model for congestion detection and dynamic route optimization.',
    longDescription:
      'Built a comprehensive real-time traffic monitoring and management system designed to reduce urban congestion. Integrates live camera feeds with a custom PyTorch computer vision model for vehicle detection and traffic density estimation. Broadcasts live traffic updates via WebSockets and computes dynamic rerouting through Google Maps API.',
    problem: 'Urban traffic congestion causes severe delays, increased emissions, and inefficient emergency response dispatching.',
    solution: 'An automated computer-vision traffic monitoring suite that identifies bottlenecks in sub-2 seconds and dynamically recalculates optical routes.',
    architecture: 'Frontend dashboard communicates via Socket.io to a Node.js/Express backend server, which interfaces with a PyTorch inference worker service and Google Maps API.',
    features: [
      'Real-time traffic monitoring via Socket.io',
      'PyTorch computer vision congestion detection',
      'Automated real-time incident alerting',
      'Google Maps API dynamic rerouting engine',
      'Interactive analytics & admin dashboard',
    ],
    technologies: ['Node.js', 'Socket.io', 'OpenCV', 'PyTorch', 'Google Maps API', 'React', 'Chart.js', 'Express.js'],
    category: ['AI/ML', 'Backend', 'Full Stack', 'Real-Time', 'Computer Vision'],
    year: '2024',
    status: 'Completed',
    team: 'Team Technovative',
    role: 'Team Lead & Core Backend Engineer',
    metrics: ['Sub-2-second alert latency', '94% vehicle detection accuracy under multi-weather conditions'],
    challenges: ['Processing high-framerate stream data with low latency', 'Preventing WebSocket message congestion during peak alerts'],
    solutions: ['Implemented frame skipping and worker thread queueing for PyTorch inference', 'Used binary frame encoding and room-based WebSocket broadcasting'],
    lessonsLearned: ['Real-time streaming architectures require decoupled queue management to maintain responsive UIs.'],
    featured: true,
    enabled: true,
    order: 1,
  },
  {
    _id: 'proj-2',
    title: 'Decentralized Urban Report Management Platform',
    slug: 'decentralized-urban-report-platform',
    shortDescription:
      'Citizen issue-reporting system with geolocation tagging and an LLM/RAG triage layer to automatically categorize and prioritize reports.',
    longDescription:
      'Architected an intelligent civic issue dispatch platform allowing citizens to file municipal reports with GPS location, media uploads, and descriptions. Incorporates a Retrieval-Augmented Generation (RAG) triage engine powered by LLMs to parse unstructured citizen complaints, classify severity, tag municipal departments, and eliminate duplicate tickets.',
    problem: 'Municipal authorities face immense manual review overhead when triaging thousands of unstructured citizen complaints.',
    solution: 'Automated AI RAG triage pipeline that ingests, categorizes, deduplicates, and assigns priority levels to incoming civic reports in real-time.',
    architecture: 'Node.js Express REST API backend with MongoDB database, JWT authentication, Role-Based Access Control (RBAC), and a LangChain RAG pipeline.',
    features: [
      'Citizen issue reporting with GPS geolocation tagging',
      'LLM/RAG triage layer for automatic ticket categorization',
      'Priority classification & duplicate report detection',
      'Secure JWT authentication & Role-Based Access Control (RBAC)',
      'Real-time status updates via WebSockets',
    ],
    technologies: ['Node.js', 'MongoDB', 'Mongoose', 'RAG', 'LangChain', 'Socket.io', 'JWT', 'RBAC', 'Express.js'],
    category: ['Backend', 'Full Stack', 'RAG', 'AI/ML'],
    year: '2024',
    status: 'Completed',
    team: 'Team Technovative',
    role: 'Backend Architect & RAG Pipeline Lead',
    metrics: ['Significantly reduced manual review overhead for civic ticket processing', 'Instant automatic classification across 12 municipal categories'],
    challenges: ['Synthesizing unstructured user input with high accuracy', 'Enforcing strict role permissions for municipal field workers vs admins'],
    solutions: ['Custom prompt engineering with few-shot domain examples in RAG index', 'Implemented flexible middleware for granular RBAC token verification'],
    lessonsLearned: ['Combining vector embeddings with relational metadata yields superior categorization precision.'],
    featured: true,
    enabled: true,
    order: 2,
  },
  {
    _id: 'proj-3',
    title: 'AI Healthcare Data & Monitoring Platform',
    slug: 'ai-healthcare-data-monitoring-platform',
    shortDescription:
      'Multi-role patient data platform with an agentic RAG assistant for record queries and a TensorFlow anomaly-detection model for real-time vitals alerts.',
    longDescription:
      'Developing a comprehensive clinical monitoring system featuring multi-role access (Doctors, Nurses, Patients). Utilizes an Agentic RAG assistant to query complex medical histories in natural language and a TensorFlow time-series model to monitor patient telemetry streams for real-time anomaly detection.',
    problem: 'Fragmented electronic health records and delayed vital sign alert triggers lead to clinical burnout and slower critical care response.',
    solution: 'An integrated clinical platform with automated vital sign anomaly detection and an intelligent Agentic RAG medical query assistant.',
    architecture: 'Express.js server interfacing with MongoDB database, Agentic RAG workflow engine, TensorFlow anomaly inference server, and WebSocket telemetry stream handler.',
    features: [
      'Multi-role patient data access control',
      'Agentic RAG assistant for medical record query processing',
      'TensorFlow anomaly-detection model for patient vitals',
      'Real-time vitals alerts via Socket.io',
      'Comprehensive clinical patient dashboard',
    ],
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'TensorFlow', 'Socket.io', 'Agentic RAG', 'Python', 'JWT'],
    category: ['AI/ML', 'Backend', 'Full Stack', 'Real-Time', 'RAG'],
    year: '2024 – Present',
    status: 'In Development',
    team: 'Team Technovative',
    role: 'System Architect & AI Lead',
    metrics: ['In Development - Target sub-500ms vitals anomaly alert threshold'],
    challenges: ['Ensuring high accuracy in medical document vector embeddings', 'Maintaining patient data confidentiality during model retrieval'],
    solutions: ['Fine-tuning RAG embedding chunking for clinical terminology', 'Implementing field-level encryption prior to vector indexing'],
    lessonsLearned: ['Agentic AI patterns greatly reduce hallucination risks in complex multi-step document reasoning.'],
    featured: true,
    enabled: true,
    order: 3,
  },
];

const fallbackSkills = [
  { name: 'JavaScript (ES6+)', category: 'Programming', icon: 'bi-filetype-js', proficiency: 92, years: '3+ years', featured: true, enabled: true, order: 1 },
  { name: 'TypeScript', category: 'Programming', icon: 'bi-filetype-ts', proficiency: 85, years: '2+ years', featured: true, enabled: true, order: 2 },
  { name: 'Python', category: 'Programming', icon: 'bi-filetype-py', proficiency: 90, years: '3+ years', featured: true, enabled: true, order: 3 },
  { name: 'C++', category: 'Programming', icon: 'bi-code-slash', proficiency: 88, years: '3+ years', featured: true, enabled: true, order: 4 },
  { name: 'Node.js', category: 'Backend & Database', icon: 'bi-box-seam', proficiency: 94, years: '3+ years', featured: true, enabled: true, order: 5 },
  { name: 'Express.js', category: 'Backend & Database', icon: 'bi-server', proficiency: 92, years: '3+ years', featured: true, enabled: true, order: 6 },
  { name: 'MongoDB & Mongoose', category: 'Backend & Database', icon: 'bi-database-fill-gear', proficiency: 92, years: '3+ years', featured: true, enabled: true, order: 7 },
  { name: 'REST APIs', category: 'Backend & Database', icon: 'bi-ethernet', proficiency: 95, years: '3+ years', featured: true, enabled: true, order: 8 },
  { name: 'PyTorch & TensorFlow', category: 'AI / ML', icon: 'bi-cpu-fill', proficiency: 88, years: '2+ years', featured: true, enabled: true, order: 9 },
  { name: 'RAG & Agentic AI', category: 'AI / ML', icon: 'bi-robot', proficiency: 90, years: '2+ years', featured: true, enabled: true, order: 10 },
  { name: 'Git & GitHub', category: 'Tools & Cloud', icon: 'bi-git', proficiency: 90, years: '3+ years', featured: true, enabled: true, order: 11 },
];

const fallbackExperiences = [
  {
    title: 'Team Lead',
    organization: 'Team Technovative',
    location: 'Bangalore, India',
    startDate: '2024',
    endDate: 'Present',
    current: true,
    description:
      'Lead a multidisciplinary engineering team building AI-driven platforms across smart cities, healthcare, and environmental sustainability.',
    responsibilities: [
      'Lead a multidisciplinary engineering team building high-impact AI-driven software platforms.',
      'Own end-to-end system architecture, backend RESTful design, and AI pipeline orchestration.',
      'Architect AI workflows combining computer vision (PyTorch), real-time WebSockets (Socket.io), and RAG/LLM triage models.',
      'Mentor team members in Node.js, Express, MongoDB, LLM integration, and scalable system design principles.',
      'Execute within rapid agile prototyping cycles during high-stakes national and international hackathons.',
    ],
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'PyTorch', 'TensorFlow', 'Socket.io', 'RAG', 'Agentic AI', 'Google Maps API'],
    achievements: ['Led team to 2× International Hackathon Victories including HawkHacks 2025 in Chicago.'],
    enabled: true,
    order: 1,
  },
];

const fallbackAchievements = [
  {
    title: '2× International Hackathon Winner',
    issuer: 'HawkHacks 2025',
    date: '2025',
    description: 'Secured 1st Place at HawkHacks 2025 in Chicago, USA, competing against global engineering teams.',
    category: 'Hackathon',
    featured: true,
    enabled: true,
    order: 1,
  },
  {
    title: 'Winner — AI Quisition',
    issuer: 'IIT BHU',
    date: '2024',
    description: 'First place winner in the premier AI Quisition challenge at Indian Institute of Technology (BHU).',
    category: 'Hackathon',
    featured: true,
    enabled: true,
    order: 2,
  },
  {
    title: '30+ Hackathon Participant',
    issuer: 'National & International Hackathons',
    date: '2024 – Present',
    description: 'Active participant and leader in over 30 top-tier hackathons across India and international stages.',
    category: 'Hackathon',
    featured: true,
    enabled: true,
    order: 3,
  },
  {
    title: 'Code For Change Award',
    issuer: 'Tech For Good Innovation',
    date: '2024',
    description: 'Recognized for engineering impactful tech-for-good software applications targeting real-world civic challenges.',
    category: 'Innovation',
    featured: true,
    enabled: true,
    order: 4,
  },
];

const fallbackHackathons = [
  {
    name: 'HawkHacks 2025',
    organizer: 'HawkHacks International',
    location: 'Chicago, USA',
    year: '2025',
    position: '1st Place Winner',
    project: 'AI Scalable Intelligence Platform',
    description: 'Built a high-throughput AI monitoring and decision system live during the 36-hour hackathon duration.',
    technologies: ['Node.js', 'Express', 'MongoDB', 'PyTorch', 'Socket.io', 'Agentic AI'],
    achievement: 'International Winner',
    teamMembers: ['Piyush Kumar Singh (Team Lead)', 'Team Technovative Members'],
    featured: true,
    enabled: true,
    order: 1,
  },
  {
    name: 'AI Quisition',
    organizer: 'IIT BHU',
    location: 'Varanasi, India',
    year: '2024',
    position: 'Winner',
    project: 'Intelligent RAG Dispatcher',
    description: 'Developed an automated AI query dispatch system evaluated on speed, precision, and architectural elegance.',
    technologies: ['Python', 'LangChain', 'RAG', 'Node.js', 'FastAPI'],
    achievement: '1st Place',
    teamMembers: ['Piyush Kumar Singh (Team Lead)', 'Team Technovative Members'],
    featured: true,
    enabled: true,
    order: 2,
  },
];

const fallbackStatistics = [
  { label: 'Hackathons Participated', value: '30+', description: 'National & International events', icon: 'bi-laptop', enabled: true, order: 1 },
  { label: 'International Wins', value: '2×', description: 'HawkHacks Chicago & Global Stage', icon: 'bi-trophy', enabled: true, order: 2 },
  { label: 'Major AI & Web Projects', value: '3+', description: 'Production-level systems built', icon: 'bi-code-slash', enabled: true, order: 3 },
  { label: 'Team Leadership', value: 'Team Lead', description: 'Team Technovative', icon: 'bi-people', enabled: true, order: 4 },
];

const fallbackEducation = [
  {
    degree: 'B.E. in Computer Science & Engineering',
    institution: 'AMC Engineering College',
    location: 'VTU, Bengaluru',
    startDate: 'September 2024',
    endDate: 'May 2028',
    current: true,
    focus: ['Full Stack Development', 'Backend Engineering', 'AI & Scalable Systems', 'Data Structures & Algorithms'],
    grade: 'First Class with Distinction',
    enabled: true,
    order: 1,
  },
];

module.exports = {
  fallbackProfile,
  fallbackSections,
  fallbackProjects,
  fallbackSkills,
  fallbackExperiences,
  fallbackAchievements,
  fallbackHackathons,
  fallbackStatistics,
  fallbackEducation,
};
