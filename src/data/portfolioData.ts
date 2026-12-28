import { PROFILE } from './verifiedKnowledge';
import heroProfileImg from '../assets/images/keshavan_profile_cutout.png';
import projKinestheticBotImg from '../assets/images/proj_kinesthetic_bot_1798482786286.jpg';
import projRishiAiImg from '../assets/images/proj_rishi_ai_1798482788189.jpg';
import projAquaMedicsImg from '../assets/images/proj_aqua_medics_1798482786652.jpg';
import projCmisImg from '../assets/images/proj_cmis_1798482788792.jpg';
import projProjectShareImg from '../assets/images/proj_projectshare_1798482788000.jpg';
import projEvVehicleImg from '../assets/images/proj_ev_vehicle_1798482789588.jpg';

export { PROFILE };

export type ProjectFilterCategory =
  | 'All'
  | 'AI/ML'
  | 'Web Development'
  | 'Robotics'
  | 'IoT'
  | 'Embedded Systems'
  | 'Automation';

export type ProjectStatusKind =
  | 'Prototype / Development'
  | 'Development / Concept'
  | 'Prototype / Academic Project'
  | 'Development'
  | 'Frontend Project'
  | 'Academic Project'
  | 'Existing Portfolio Project'
  | 'Planned / Development'
  | 'Experimental Concept';

export interface ArchitectureStep {
  layer: string;
  title: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  fullTitle?: string;
  categoryLabel: string;
  filters: ProjectFilterCategory[];
  shortDescription: string;
  status: ProjectStatusKind;
  isFlagship?: boolean;
  technologies: string[];
  imageUrl?: string;
  artworkVariant?:
    | 'brain-edge'
    | 'hashtag-creators'
    | 'secure-quiz'
    | 'ai-automation';
  implementedFeatures: string[];
  plannedFeatures: string[];
  repoUrl?: string;
  repoLabel?: string;
  liveUrl?: string;
  caseStudy: {
    overview: string;
    problemStatement: string;
    objectives: string[];
    architecture: ArchitectureStep[];
    developmentWorkflow: string[];
    challengesAndSolutions: Array<{ challenge: string; solution: string }>;
    futureScope: string[];
  };
}

export interface MiniProjectItem {
  id: string;
  title: string;
  category: string;
  status: string;
  description: string;
  technologies: string[];
  iconKey: 'mobile' | 'bluetooth' | 'light' | 'solar';
}

export type SkillCategoryId =
  | 'All'
  | 'Programming'
  | 'Frontend'
  | 'Backend'
  | 'Database'
  | 'Mobile'
  | 'AI & Computer Vision'
  | 'Robotics & IoT'
  | 'Tools';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategoryId, 'All'>;
  context: string;
  focusTag: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  kind: 'Education' | 'Internship' | 'Placeholder' | 'Workshop' | 'Hackathon' | 'Presentation';
  title: string;
  organization: string;
  location?: string;
  description: string;
  verified: boolean;
  editableNote?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  area: string;
  statusNote: string;
  credentialUrl?: string;
}

export const HERO_PROFILE_IMAGE = heroProfileImg;

export const RESUME_DOWNLOAD_URL = './Keshavan_S_Resume.pdf';

export const ABOUT_PILLARS = [
  {
    id: 'software',
    number: '01',
    title: 'Software Development',
    description:
      'Building structured web and mobile applications across React, Java, Spring Boot, REST APIs, and MySQL with clean maintainable architecture.',
    highlights: ['React & TypeScript', 'Spring Boot & REST', 'MySQL & Flutter'],
  },
  {
    id: 'ai',
    number: '02',
    title: 'AI & Intelligent Systems',
    description:
      'Exploring computer vision, pose tracking, conversational voice concepts, and practical automation that turn raw signals into helpful software behavior.',
    highlights: ['Python & MediaPipe', 'Pose & Gesture Logic', 'Conversational AI Concepts'],
  },
  {
    id: 'robotics',
    number: '03',
    title: 'Robotics & Innovation',
    description:
      'Connecting software with the physical world through Arduino, ESP32, sensors, Webots simulation, and assistive technology aimed at everyday impact.',
    highlights: ['Webots & NAO Simulation', 'Arduino & ESP32', 'Assistive Systems'],
  },
] as const;

export const SKILL_CATEGORIES: SkillCategoryId[] = [
  'All',
  'Programming',
  'Frontend',
  'Backend',
  'Database',
  'Mobile',
  'AI & Computer Vision',
  'Robotics & IoT',
  'Tools',
];

export const SKILLS_DATA: SkillItem[] = [
  // Programming
  {
    name: 'Python',
    category: 'Programming',
    context: 'Used in AI/computer vision prototypes, scripting, data analysis, and certified coursework.',
    focusTag: 'Core Language',
  },
  {
    name: 'Java',
    category: 'Programming',
    context: 'Core language for backend learning, CODTECH internship work, and course completion.',
    focusTag: 'Core Language',
  },
  {
    name: 'JavaScript',
    category: 'Programming',
    context: 'Interactive web interfaces, quiz platforms, and frontend logic.',
    focusTag: 'Web Logic',
  },
  // Frontend
  {
    name: 'HTML',
    category: 'Frontend',
    context: 'Semantic document structure for web applications and portfolio builds.',
    focusTag: 'UI Foundation',
  },
  {
    name: 'CSS',
    category: 'Frontend',
    context: 'Responsive layouts, custom visual systems, and modern styling.',
    focusTag: 'UI Styling',
  },
  {
    name: 'React',
    category: 'Frontend',
    context: 'Component-driven interfaces used across CMIS, ProjectShare, and creators-react.',
    focusTag: 'Frontend Framework',
  },
  // Backend
  {
    name: 'Spring Boot',
    category: 'Backend',
    context: 'Java backend architecture explored in full-stack learning projects like CMIS.',
    focusTag: 'Server Framework',
  },
  {
    name: 'REST APIs',
    category: 'Backend',
    context: 'Connecting frontend apps with structured backend endpoints and JSON payloads.',
    focusTag: 'Integration',
  },
  // Database
  {
    name: 'MySQL',
    category: 'Database',
    context: 'Relational schema design and data persistence in management system development.',
    focusTag: 'Relational Data',
  },
  // Mobile
  {
    name: 'Flutter',
    category: 'Mobile',
    context: 'Cross-platform mobile interface exploration for personal utility projects.',
    focusTag: 'Cross-Platform',
  },
  {
    name: 'Android Development',
    category: 'Mobile',
    context: 'Android Studio exploration tied to Aqua Medics and mobile experiments.',
    focusTag: 'Mobile App',
  },
  // AI & Computer Vision
  {
    name: 'AI/ML Fundamentals',
    category: 'AI & Computer Vision',
    context: 'Foundational exploration of intelligent classification, early-warning concepts, and applied AI.',
    focusTag: 'Foundations',
  },
  {
    name: 'MediaPipe',
    category: 'AI & Computer Vision',
    context: 'Real-time landmark tracking pipeline driving KinestheticBot gesture concepts.',
    focusTag: 'Vision Pipeline',
  },
  {
    name: 'Human Pose Detection',
    category: 'AI & Computer Vision',
    context: 'Mapping full-body posture and movement vectors into simulation commands.',
    focusTag: 'Interaction',
  },
  // Robotics & IoT
  {
    name: 'Arduino',
    category: 'Robotics & IoT',
    context: 'Microcontroller prototyping for sensors, balancing concepts, and academic hardware.',
    focusTag: 'Embedded Control',
  },
  {
    name: 'ESP32',
    category: 'Robotics & IoT',
    context: 'Bluetooth and wireless IoT experiments including voice-controlled lighting.',
    focusTag: 'Connected IoT',
  },
  {
    name: 'Sensors',
    category: 'Robotics & IoT',
    context: 'Water-quality (pH, turbidity, TDS, temperature) and motion sensing integration.',
    focusTag: 'Hardware Input',
  },
  {
    name: 'Webots',
    category: 'Robotics & IoT',
    context: '3D robotics simulation environment used for virtual NAO robot control experiments.',
    focusTag: 'Simulation',
  },
  // Tools
  {
    name: 'Git',
    category: 'Tools',
    context: 'Version control workflow for tracking project iterations and code history.',
    focusTag: 'Workflow',
  },
  {
    name: 'GitHub',
    category: 'Tools',
    context: 'Repository hosting, GitHub Pages deployments, and collaborative coding.',
    focusTag: 'Collaboration',
  },
  {
    name: 'VS Code',
    category: 'Tools',
    context: 'Primary lightweight editor for web, Python, and embedded code.',
    focusTag: 'Editor',
  },
  {
    name: 'IntelliJ IDEA',
    category: 'Tools',
    context: 'Java and Spring Boot development environment.',
    focusTag: 'IDE',
  },
  {
    name: 'n8n',
    category: 'Tools',
    context: 'Visual node-based workflow automation explored for AI and messaging pipelines.',
    focusTag: 'Automation',
  },
];

export const PROJECT_FILTERS: ProjectFilterCategory[] = [
  'All',
  'AI/ML',
  'Web Development',
  'Robotics',
  'IoT',
  'Embedded Systems',
  'Automation',
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'kinesthetic-bot',
    number: '01',
    title: 'KinestheticBot',
    categoryLabel: 'AI + Robotics + Computer Vision',
    filters: ['AI/ML', 'Robotics', 'Embedded Systems'],
    shortDescription:
      'A human-interactive robotics simulation project exploring natural human-robot interaction using pose detection, motion tracking, and AI-driven control.',
    status: 'Prototype / Development',
    isFlagship: true,
    imageUrl: projKinestheticBotImg,
    technologies: ['Python', 'MediaPipe', 'OpenCV', 'Webots', 'Computer Vision'],
    implementedFeatures: [
      'Human pose landmark tracking prototype using MediaPipe and OpenCV.',
      'Gesture and body movement angle extraction experiments.',
      'Webots NAO humanoid robot simulation environment setup.',
    ],
    plannedFeatures: [
      'Robust multi-class human action recognition pipeline.',
      'Hands-free voice-command orchestration coupled with gesture overrides.',
      'Real-time bidirectional tactile/feedback simulation loop.',
    ],
    caseStudy: {
      overview:
        'KinestheticBot investigates how people can interact with humanoid robotics through natural body language rather than rigid joystick commands or complex code interfaces.',
      problemStatement:
        'Conventional robot control often demands specialized interfaces and steep learning curves, creating friction for assistive and educational human-robot interaction.',
      objectives: [
        'Capture full-body pose landmarks reliably from a standard webcam stream.',
        'Translate posture vectors and gesture patterns into clear, safe robot movement states.',
        'Validate control logic virtually in Webots before considering physical actuator hardware.',
      ],
      architecture: [
        { layer: 'Input', title: 'Camera Feed', detail: 'Live video stream captured via OpenCV.' },
        { layer: 'Vision', title: 'MediaPipe Pose', detail: '33-point skeletal landmark extraction and smoothing.' },
        { layer: 'Logic', title: 'Gesture Mapper', detail: 'Maps joint angles and thresholds to discrete robot actions.' },
        { layer: 'Simulation', title: 'Webots NAO', detail: 'Virtual humanoid actuator response and motion verification.' },
      ],
      developmentWorkflow: [
        'Built standalone Python pose-tracking scripts to verify landmark stability.',
        'Defined simple gesture-to-command state mappings for safe motion transitions.',
        'Set up the Webots NAO simulation world to test virtual responses.',
      ],
      challengesAndSolutions: [
        {
          challenge: 'Frame-to-frame landmark jitter causing abrupt motion signals.',
          solution: 'Applied threshold dead-zones and angle smoothing before emitting robot commands.',
        },
        {
          challenge: 'Bridging vision script speed with simulation step timing.',
          solution: 'Decoupled frame inference from simulation ticks so control updates remain predictable.',
        },
      ],
      futureScope: [
        'Integrate speech command fusion for hybrid voice-and-gesture control.',
        'Evaluate lightweight action classification models for smoother transitions.',
      ],
    },
  },
  {
    id: 'rishi-ai',
    number: '02',
    title: 'Rishi AI',
    categoryLabel: 'Artificial Intelligence + Voice Technology',
    filters: ['AI/ML', 'Automation'],
    shortDescription:
      'An AI-powered voice assistant concept designed to provide natural voice-based interactions and intelligent call-assistant functionality across Tamil, English, and Thanglish.',
    status: 'Development / Concept',
    isFlagship: true,
    imageUrl: projRishiAiImg,
    technologies: ['Python', 'Conversational AI', 'Voice UX', 'Multilingual Design'],
    implementedFeatures: [
      'Concept architecture and conversation flow design for bilingual queries.',
      'Interaction blueprint covering Tamil, English, and Thanglish phrasing styles.',
    ],
    plannedFeatures: [
      'Natural real-time speech-to-text and text-to-speech pipeline.',
      'Automated call-assistant workflow for summarizing incoming inquiries.',
      'Context-aware intelligent response engine with safe fallback routing.',
    ],
    caseStudy: {
      overview:
        'Rishi AI explores a regional-first conversational assistant built for natural code-switching between Tamil, English, and everyday Thanglish.',
      problemStatement:
        'Many voice assistants struggle with natural Tamil-English code-switching, making voice automation feel unnatural for everyday users in Tamil Nadu.',
      objectives: [
        'Design conversational flows that understand mixed-language requests smoothly.',
        'Outline a practical call-assistant workflow with clear user confirmation.',
        'Keep the architecture modular so speech and language providers can evolve.',
      ],
      architecture: [
        { layer: 'Audio', title: 'Voice Input', detail: 'Planned low-latency capture with noise handling.' },
        { layer: 'Language', title: 'Code-Switch Layer', detail: 'Intent understanding across Tamil, English, and Thanglish.' },
        { layer: 'Workflow', title: 'Call Assistant', detail: 'Structured task routing and message drafting concept.' },
        { layer: 'Output', title: 'Natural Speech', detail: 'Concise spoken responses matching caller language.' },
      ],
      developmentWorkflow: [
        'Documented target user scenarios including quick reminders and call screening.',
        'Outlined intent categories and natural bilingual sample utterances.',
        'Evaluating API and speech pipeline options for prototype validation.',
      ],
      challengesAndSolutions: [
        {
          challenge: 'Informal Thanglish spelling and pronunciation variability.',
          solution: 'Designed intent matching around semantic examples rather than rigid keyword rules.',
        },
        {
          challenge: 'Avoiding over-automation on sensitive phone conversations.',
          solution: 'Defined explicit handoff and summary confirmation steps in the concept flow.',
        },
      ],
      futureScope: [
        'Build an end-to-end voice demo prototype with measurable latency testing.',
        'Add user-controlled call etiquette preferences and summary logs.',
      ],
    },
  },
  {
    id: 'aqua-medics',
    number: '03',
    title: 'Aqua Medics',
    fullTitle: 'Smart Community Health Monitoring and Early Warning System for Water-Borne Diseases',
    categoryLabel: 'AI + IoT + Healthcare Technology',
    filters: ['AI/ML', 'IoT', 'Web Development'],
    shortDescription:
      'A proposed smart monitoring platform designed to help communities and authorities monitor water-quality concerns and identify potential water-borne disease risks.',
    status: 'Prototype / Academic Project',
    isFlagship: true,
    imageUrl: projAquaMedicsImg,
    technologies: ['Python', 'Java', 'Android Studio', 'HTML', 'CSS', 'IoT Sensors', 'CSV Analysis'],
    implementedFeatures: [
      'System architecture for tracking pH, temperature, turbidity, and TDS parameters.',
      'Structured CSV-based data analysis workflow concept for local water records.',
      'UI concepts for community water reporting and administrative review.',
    ],
    plannedFeatures: [
      'Live microcontroller telemetry ingestion from field sensor stations.',
      'Validated hospital data integration and geographic risk map layers.',
      'AI-assisted early-warning alerting and government reporting portal (not yet operational in real-world deployments).',
    ],
    caseStudy: {
      overview:
        'Aqua Medics proposes a unified feedback loop between community water-quality readings, resident issue reports, and public health authorities.',
      problemStatement:
        'Delayed reporting of contaminated water sources makes it harder for local communities and authorities to spot clusters of water-borne illness early.',
      objectives: [
        'Track core water-quality indicators: pH, temperature, turbidity, and TDS.',
        'Provide a structured channel for citizens to log local water issues.',
        'Explore clear visual dashboards that summarize potential risk zones for review.',
      ],
      architecture: [
        { layer: 'Field', title: 'IoT Sensors', detail: 'Proposed pH, turbidity, TDS, and temperature probes.' },
        { layer: 'Ingestion', title: 'Data Pipeline', detail: 'Python CSV processing and validation workflow.' },
        { layer: 'Access', title: 'Mobile & Web UI', detail: 'Android Studio and HTML/CSS community reporting screens.' },
        { layer: 'Review', title: 'Health Dashboard', detail: 'Geographic overview and hospital data summary concept.' },
      ],
      developmentWorkflow: [
        'Researched standard potable water thresholds and reporting workflows.',
        'Designed modular interfaces for citizens, clinics, and civic reviewers.',
        'Prototype remains an academic concept without live hospital deployment.',
      ],
      challengesAndSolutions: [
        {
          challenge: 'Sensor drift and noisy readings in real outdoor water samples.',
          solution: 'Included calibration checks and multi-parameter sanity ranges in the data model.',
        },
        {
          challenge: 'Presenting technical water chemistry clearly to non-technical residents.',
          solution: 'Paired numeric measurements with plain-language threshold guidance.',
        },
      ],
      futureScope: [
        'Bench-test hardware sensor nodes with logged sample datasets.',
        'Validate predictive risk concepts rigorously before any real-world claims.',
      ],
    },
  },
  {
    id: 'cmis',
    number: '04',
    title: 'CMIS',
    categoryLabel: 'Full-Stack Web Development',
    filters: ['Web Development'],
    shortDescription:
      'A full-stack management system developed as a practical learning project, combining a modern React frontend with Spring Boot REST APIs and MySQL persistence.',
    status: 'Development',
    imageUrl: projCmisImg,
    technologies: ['React', 'Spring Boot', 'Java', 'MySQL', 'REST APIs'],
    implementedFeatures: [
      'Component-based React frontend layout structure.',
      'Spring Boot backend service exploration and relational MySQL schema.',
      'REST API contract design linking UI views to database tables.',
    ],
    plannedFeatures: [
      'Complete role-based access workflows across all management modules.',
      'Automated test coverage for backend endpoints and validation rules.',
    ],
    caseStudy: {
      overview:
        'CMIS serves as a hands-on full-stack engineering build bridging modern React interfaces with enterprise-style Java Spring Boot services.',
      problemStatement:
        'Learning real-world full-stack architecture requires moving beyond static pages into structured APIs, relational integrity, and clean frontend-backend separation.',
      objectives: [
        'Build a clean React interface communicating purely through REST endpoints.',
        'Model relational records cleanly inside MySQL via Spring Boot.',
        'Practice debugging serialization, validation, and data-flow boundaries.',
      ],
      architecture: [
        { layer: 'Client', title: 'React UI', detail: 'Structured modular views and form validation.' },
        { layer: 'API', title: 'Spring Boot', detail: 'Java controller and service layers handling business logic.' },
        { layer: 'Storage', title: 'MySQL Database', detail: 'Normalized relational tables with structured keys.' },
      ],
      developmentWorkflow: [
        'Defined entity relationships and REST resource endpoints.',
        'Implemented core Java services and tested endpoints incrementally.',
        'Built responsive React screens consuming structured JSON responses.',
      ],
      challengesAndSolutions: [
        {
          challenge: 'Keeping frontend state synchronized with backend validation errors.',
          solution: 'Standardized error payload shapes across API responses.',
        },
      ],
      futureScope: [
        'Finalize authentication workflows and publish documentation.',
        'Add containerized local setup for reproducible testing.',
      ],
    },
  },
  {
    id: 'projectshare',
    number: '05',
    title: 'ProjectShare',
    categoryLabel: 'Full-Stack Platform',
    filters: ['Web Development'],
    shortDescription:
      'A platform concept designed to connect students and project creators through a structured project-request and sharing system for hardware and software builds.',
    status: 'Prototype / Development',
    imageUrl: projProjectShareImg,
    technologies: ['React', 'JavaScript', 'HTML', 'CSS'],
    implementedFeatures: [
      'Hardware and software category browsing structure.',
      'Structured project requirements and technology stack display.',
      'Submission workflow UI and clean user-friendly layout.',
    ],
    plannedFeatures: [
      'Authenticated file sharing and cloud attachment storage.',
      'Creator messaging and request status tracking backend.',
    ],
    caseStudy: {
      overview:
        'ProjectShare streamlines how students describe technical project ideas, specify hardware/software stacks, and share project resources cleanly.',
      problemStatement:
        'Student project requests are often scattered across informal chat threads without clear tech stacks, requirements, or deliverable lists.',
      objectives: [
        'Organize requests clearly across hardware and software tracks.',
        'Capture technology stacks and requirements in a predictable template.',
        'Make browsing and submitting approachable on both desktop and mobile.',
      ],
      architecture: [
        { layer: 'Browse', title: 'Category Catalog', detail: 'Hardware and software filter views in React.' },
        { layer: 'Submit', title: 'Request Form', detail: 'Structured scope, stack, and timeline intake.' },
        { layer: 'Exchange', title: 'File Sharing', detail: 'Planned artifact upload and download layer.' },
      ],
      developmentWorkflow: [
        'Mapped common fields students need when sharing academic projects.',
        'Designed responsive card layouts and submission states in React.',
      ],
      challengesAndSolutions: [
        {
          challenge: 'Keeping intake forms thorough without overwhelming students.',
          solution: 'Grouped fields into concise stack, scope, and reference sections.',
        },
      ],
      futureScope: [
        'Connect persistent backend storage and file-upload validation.',
        'Add creator profiles and project progress milestones.',
      ],
    },
  },
  {
    id: 'brain-edge',
    number: '06',
    title: 'Brain-Edge',
    categoryLabel: 'EdTech + Web Development',
    filters: ['Web Development'],
    shortDescription:
      'An online quiz and learning platform concept featuring structured assessments, result evaluation, and automated certificate generation.',
    status: 'Development / Concept',
    artworkVariant: 'brain-edge',
    technologies: ['JavaScript', 'HTML', 'CSS', 'Web Technologies'],
    implementedFeatures: [
      'Interactive quiz flow and score calculation logic concept.',
      'Student-focused learning interface layout.',
    ],
    plannedFeatures: [
      'Verified certificate generation pipeline with unique credential IDs.',
      'Topic-based analytics and instructor question-bank editor.',
    ],
    caseStudy: {
      overview:
        'Brain-Edge aims to simplify practice assessments for students by pairing clean quiz flows with clear evaluation summaries and completion certificates.',
      problemStatement:
        'Many lightweight quiz tools lack cohesive assessment feedback and clean completion records for learners.',
      objectives: [
        'Deliver a distraction-free quiz interface across screen sizes.',
        'Evaluate responses accurately with immediate post-quiz review.',
        'Support structured certificate generation for completed tracks.',
      ],
      architecture: [
        { layer: 'UI', title: 'Quiz Runner', detail: 'Timed or self-paced question presentation.' },
        { layer: 'Engine', title: 'Evaluator', detail: 'Client/server scoring and feedback summaries.' },
        { layer: 'Output', title: 'Certificates', detail: 'Planned printable credential generation.' },
      ],
      developmentWorkflow: [
        'Sketched learner quiz flow from onboarding to summary view.',
        'Explored deterministic scoring logic in JavaScript.',
      ],
      challengesAndSolutions: [
        {
          challenge: 'Preventing accidental loss of progress during quizzes.',
          solution: 'Designed predictable question navigation and explicit submit confirmation.',
        },
      ],
      futureScope: [
        'Add backend persistence for user attempts and certificate verification.',
      ],
    },
  },
  {
    id: 'hashtag-creators',
    number: '07',
    title: 'Hashtag Creators',
    categoryLabel: 'Creative Technology + Web Development',
    filters: ['Web Development'],
    shortDescription:
      'A creative digital services platform showcasing web development, photo editing, video editing, drawing, and digital design with custom branding.',
    status: 'Frontend Project',
    artworkVariant: 'hashtag-creators',
    technologies: ['React', 'TypeScript', 'HTML', 'CSS', 'JavaScript'],
    repoUrl: 'https://github.com/Kesh-2006-VNR/creators-react',
    repoLabel: 'creators-react',
    liveUrl: 'https://kesh-2006-vnr.github.io/creators-react/',
    implementedFeatures: [
      'Service presentation for web development, editing, drawing, and design.',
      'Responsive portfolio gallery and custom studio branding.',
      'Published React frontend deployed via GitHub Pages (plus earlier HTML/CSS Hashtag-Creators repo).',
    ],
    plannedFeatures: [
      'Structured client inquiry tracking and expanded case-study showcases.',
    ],
    caseStudy: {
      overview:
        'Hashtag Creators is a real frontend showcase built to present multidisciplinary creative services—spanning web builds, visual editing, and illustration—in one cohesive digital studio site.',
      problemStatement:
        'Presenting diverse creative disciplines together often feels fragmented without unified typography, spacing, and service framing.',
      objectives: [
        'Unify web development, photo/video editing, and digital art under one clear identity.',
        'Deliver a fast, responsive frontend hosted on GitHub Pages.',
        'Make browsing services and initiating inquiries straightforward.',
      ],
      architecture: [
        { layer: 'Brand', title: 'Design System', detail: 'Cohesive layout grid and custom visual identity.' },
        { layer: 'Frontend', title: 'React & TypeScript', detail: 'Migrated from initial HTML/CSS/JS build into modular React components.' },
        { layer: 'Hosting', title: 'GitHub Pages', detail: 'Static production deployment from repository workflows.' },
      ],
      developmentWorkflow: [
        'Launched initial multi-page static version (Hashtag-Creators repo).',
        'Rebuilt into a modern React + TypeScript experience (creators-react repo).',
      ],
      challengesAndSolutions: [
        {
          challenge: 'Balancing rich visual galleries with quick mobile load times.',
          solution: 'Structured clean responsive grids and focused component styling.',
        },
      ],
      futureScope: [
        'Expand project showcase entries and integrate structured client briefs.',
      ],
    },
  },
  {
    id: 'self-driving-ev',
    number: '08',
    title: 'Self-Driving Electric Vehicle',
    categoryLabel: 'Embedded Systems + Robotics + Electric Mobility',
    filters: ['Robotics', 'Embedded Systems', 'IoT'],
    shortDescription:
      'An academic engineering project exploring an intelligent electric vehicle concept for accessibility, combining autonomous navigation concepts and gyroscopic self-balancing technology.',
    status: 'Academic Project',
    imageUrl: projEvVehicleImg,
    technologies: ['Arduino', 'Sensors', 'Embedded Systems', 'Gyroscopic Balancing'],
    implementedFeatures: [
      'Working academic layout and control concept for accessibility-focused mobility.',
      'Sensor-assisted navigation and self-balancing study using Arduino concepts.',
    ],
    plannedFeatures: [
      'Closed-loop field validation under varied payload and surface conditions.',
      'Enhanced obstacle classification and safety override hardware.',
    ],
    caseStudy: {
      overview:
        'Rooted in Electrical and Electronics Engineering, this academic project investigates accessible electric mobility aided by autonomous sensing and gyroscopic stabilization concepts.',
      problemStatement:
        'Conventional personal mobility devices can require sustained manual balance and effort, motivating research into self-stabilizing assistive designs.',
      objectives: [
        'Study how gyroscopic balancing principles support vehicle stability.',
        'Explore basic autonomous obstacle sensing using microcontroller-driven sensors.',
        'Document a practical working layout centered on user safety and accessibility.',
      ],
      architecture: [
        { layer: 'Sensing', title: 'IMU & Obstacle Sensors', detail: 'Orientation tilt tracking and proximity inputs.' },
        { layer: 'Control', title: 'Arduino Core', detail: 'Embedded decision loop processing sensor feedback.' },
        { layer: 'Actuation', title: 'Drive & Balance', detail: 'Conceptual electric drive paired with balancing feedback.' },
      ],
      developmentWorkflow: [
        'Developed block diagrams and working layout documentation.',
        'Presented academic progress and refined stability concepts.',
      ],
      challengesAndSolutions: [
        {
          challenge: 'Noise and delay in tilt readings during dynamic motion.',
          solution: 'Structured clear filtering steps before feeding angles into control logic.',
        },
      ],
      futureScope: [
        'Upgrade sensing modules and prototype modular power-management safeguards.',
      ],
    },
  },
  {
    id: 'secure-quiz-portal',
    number: '09',
    title: 'Secure Quiz Portal',
    categoryLabel: 'Web Development + Security',
    filters: ['Web Development'],
    shortDescription:
      'A web-based examination platform concept focused on authenticated quiz access, secure assessments, and fair examination workflows.',
    status: 'Existing Portfolio Project',
    artworkVariant: 'secure-quiz',
    technologies: ['Web Technologies', 'Authentication Concepts', 'Assessment Workflows'],
    implementedFeatures: [
      'Concept and existing portfolio showcase for assigned-quiz-only access.',
      'Structured focus on authentication and fair examination workflow design.',
    ],
    plannedFeatures: [
      'Server-enforced session integrity checks and detailed audit trails.',
    ],
    caseStudy: {
      overview:
        'Featured in Keshavan’s existing portfolio, Secure Quiz Portal focuses on ensuring students can access only their assigned assessments inside a structured, fair examination environment.',
      problemStatement:
        'Informal online quizzes often lack scoped access controls, making it easy for links to be shared outside intended student cohorts.',
      objectives: [
        'Scope quiz visibility strictly to assigned students.',
        'Promote reliable, distraction-free assessment completion.',
        'Establish clear boundaries for fair examination workflows.',
      ],
      architecture: [
        { layer: 'Access', title: 'Scoped Authentication', detail: 'Student identity check against assigned quiz roster.' },
        { layer: 'Session', title: 'Exam Workspace', detail: 'Focused assessment view minimizing accidental exits.' },
        { layer: 'Integrity', title: 'Review Controls', detail: 'Structured logging concepts supporting fair evaluation.' },
      ],
      developmentWorkflow: [
        'Outlined student assignment rules and exam lifecycle states.',
        'Documented platform goals in the initial portfolio release.',
      ],
      challengesAndSolutions: [
        {
          challenge: 'Balancing strict exam rules with reliable usability on modest devices.',
          solution: 'Prioritized clean lightweight web views and clear user feedback.',
        },
      ],
      futureScope: [
        'Pair with a hardened backend API and role-scoped instructor dashboard.',
      ],
    },
  },
  {
    id: 'ai-automation-workflow',
    number: '10',
    title: 'AI Automation Workflow',
    categoryLabel: 'AI + Workflow Automation',
    filters: ['AI/ML', 'Automation'],
    shortDescription:
      'An automation project concept exploring AI-assisted content generation and social media workflow orchestration using n8n, Telegram, and HTTP requests.',
    status: 'Planned / Development',
    artworkVariant: 'ai-automation',
    technologies: ['n8n', 'Telegram', 'HTTP Request', 'AI Integrations'],
    implementedFeatures: [
      'Workflow blueprint outlining trigger, draft generation, and human review nodes.',
    ],
    plannedFeatures: [
      'Live Telegram approval bot integration.',
      'AI-assisted video/content generation nodes (not yet operational).',
      'Verified social publishing integrations after API review and testing.',
    ],
    caseStudy: {
      overview:
        'A node-based automation concept designed to streamline repetitive content preparation tasks while keeping a human-in-the-loop approval step before publishing.',
      problemStatement:
        'Drafting, formatting, and scheduling technical updates across platforms manually consumes time better spent building projects.',
      objectives: [
        'Orchestrate repeatable drafting steps inside n8n.',
        'Include an explicit Telegram review step before any external publishing.',
        'Test HTTP Request integrations cleanly against documented APIs.',
      ],
      architecture: [
        { layer: 'Trigger', title: 'Event / Prompt', detail: 'Scheduled or manual idea intake via Telegram.' },
        { layer: 'Process', title: 'AI & HTTP Nodes', detail: 'Planned content drafting and formatting requests.' },
        { layer: 'Approve', title: 'Human Review', detail: 'Explicit sign-off before any downstream publish step.' },
      ],
      developmentWorkflow: [
        'Mapped out node sequence and error-handling branches in n8n.',
        'Publishing and video integrations remain planned until configured and tested.',
      ],
      challengesAndSolutions: [
        {
          challenge: 'Preventing unreviewed AI-generated posts from publishing automatically.',
          solution: 'Designed mandatory manual approval gates inside the workflow.',
        },
      ],
      futureScope: [
        'Configure sandbox Telegram bot webhooks and test end-to-end draft approval.',
      ],
    },
  },
];

export const ADDITIONAL_PROJECTS: MiniProjectItem[] = [
  {
    id: 'gym-app',
    title: 'Gym Management Mobile App',
    category: 'Mobile Development',
    status: 'Experimental / Concept',
    description:
      'Mobile application concept for organizing member schedules, workout routines, and tracking workflows cleanly.',
    technologies: ['Flutter', 'Android'],
    iconKey: 'mobile',
  },
  {
    id: 'esp32-voice-led',
    title: 'ESP32 Bluetooth Voice-Controlled LED System',
    category: 'IoT & Embedded',
    status: 'Experimental Project',
    description:
      'Hardware experiment pairing an ESP32 microcontroller over Bluetooth to toggle lighting states via spoken commands.',
    technologies: ['ESP32', 'Bluetooth', 'IoT'],
    iconKey: 'bluetooth',
  },
  {
    id: 'smart-rgb',
    title: 'Smart RGB Lighting Control',
    category: 'Embedded Systems',
    status: 'Experimental Project',
    description:
      'Microcontroller-driven RGB color and brightness control exploration for interactive desk and room ambience.',
    technologies: ['Arduino / ESP32', 'PWM Control'],
    iconKey: 'light',
  },
  {
    id: 'solar-ev-charging',
    title: 'Solar-Powered EV Charging Concept',
    category: 'Clean Energy & Mobility',
    status: 'Academic Concept',
    description:
      'Electrical engineering concept exploring solar energy harvesting integrated into accessible EV charging layouts.',
    technologies: ['Power Electronics', 'Solar Concept'],
    iconKey: 'solar',
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'edu-psna',
    period: '2023 – 2027',
    kind: 'Education',
    title: 'B.E. Electrical and Electronics Engineering',
    organization: 'PSNA College of Engineering and Technology',
    location: 'Dindigul, Tamil Nadu',
    description:
      'Undergraduate engineering studies combining electrical and electronics fundamentals with software development, embedded systems, robotics, and assistive technology projects.',
    verified: true,
  },
  {
    id: 'intern-codtech',
    period: 'July 5, 2025 – August 5, 2025',
    kind: 'Internship',
    title: 'Java Programming Internship',
    organization: 'CODTECH IT SOLUTIONS',
    description:
      'Internship completed during Summer 2025 focused on Java programming (referenced on verified resume and portfolio records).',
    verified: true,
  },
  {
    id: 'intern-ediglobe',
    period: 'Dates pending verification',
    kind: 'Placeholder',
    title: 'Web Development Internship (Editable Placeholder)',
    organization: 'Ediglobe',
    description:
      'Referenced from an earlier resume draft. Exact dates, completion status, and verified details should be confirmed here before listing specific outcomes.',
    verified: false,
    editableNote: 'Editable placeholder — confirm exact dates and status.',
  },
  {
    id: 'activity-powergale',
    period: '2025',
    kind: 'Presentation',
    title: 'Paper Vista — Power Gale 2K25',
    organization: 'Dept. of EEE, PSNACET',
    description: 'Participated in the Paper Vista paper presentation at the National Level Technical Symposium Power Gale 2K25.',
    verified: true,
  },
  {
    id: 'activity-hackathons',
    period: 'Academic Period',
    kind: 'Hackathon',
    title: 'Hackathons & Technical Workshops',
    organization: 'K. Ramakrishnan College of Engineering · PSNACET · Thiagarajar College of Engineering',
    description:
      'Participated in the National Level Hackathon Event (K. Ramakrishnan College of Engineering, Tiruchirappalli), IEEE 7-Hour Hackathon (Dept. of EEE & IEEE Student Branch, PSNACET), and a workshop at Thiagarajar College of Engineering.',
    verified: true,
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-python',
    title: 'Python Certification',
    issuer: 'Infosys Springboard',
    area: 'Programming & Problem Solving',
    statusNote: 'Listed on verified portfolio and resume. Certificate document link can be added when uploaded.',
  },
  {
    id: 'cert-java',
    title: 'Java Programming Course Completion',
    issuer: 'Course Completion Certificate',
    area: 'Object-Oriented Java Programming',
    statusNote: 'Listed on verified portfolio and resume. Certificate document link can be added when uploaded.',
  },
];

export const SUGGESTED_ASSISTANT_PROMPTS = [
  'Who is Keshavan?',
  'Tell me about KinestheticBot',
  'What skills does he work with?',
  'How can I contact him?',
];
