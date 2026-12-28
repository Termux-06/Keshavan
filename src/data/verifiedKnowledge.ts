/**
 * Pure verified text knowledge base shared safely between browser and Node server.
 * IMPORTANT: Never import image assets or browser-only APIs in this file.
 */

export const PROFILE = {
  name: 'Keshavan S',
  displayWordmark: 'KESHAVAN S',
  greetingLabel: "Hello, I'm Keshavan",
  headline: 'Building Intelligent Ideas Into Reality.',
  subheadline: 'Full-Stack Developer | AI & Robotics Enthusiast | Creative Technologist',
  summary:
    "I'm Keshavan S, an aspiring Full-Stack Developer and technology enthusiast exploring the intersection of AI, robotics, software engineering, and creative innovation.",
  mission:
    'Creating innovative technology solutions that solve real-world problems, with interests in software development, automation, robotics, and assistive technology.',
  email: 'keshavans074@gmail.com',
  whatsappNumber: '918870582806',
  whatsappDisplay: '+91 88705 82806',
  location: 'Dindigul, Tamil Nadu, India',
  githubUsername: 'Kesh-2006-VNR',
  githubUrl: 'https://github.com/Kesh-2006-VNR',
  linkedinUrl: 'https://www.linkedin.com/in/keshavan-s-7044b62ba',
  existingPortfolioUrl: 'https://kesh-2006-vnr.github.io/My-Profile/',
  education: {
    degree: 'B.E. Electrical and Electronics Engineering',
    college: 'PSNA College of Engineering and Technology, Dindigul',
    duration: '2023–2027',
  },
  rotatingRoles: [
    'Full-Stack Developer',
    'AI Enthusiast',
    'Robotics Developer',
    'Creative Technologist',
    'Problem Solver',
  ],
} as const;

export const KNOWLEDGE_SNIPPETS = {
  bio: `${PROFILE.name} is an undergraduate pursuing ${PROFILE.education.degree} at ${PROFILE.education.college} (${PROFILE.education.duration}), based in ${PROFILE.location}. His focus spans full-stack development, AI/ML, computer vision, robotics, embedded systems, automation, and assistive technology.`,
  skills:
    'Programming: Python, Java, JavaScript. Frontend: HTML, CSS, React. Backend: Spring Boot, REST APIs. Database: MySQL. Mobile: Flutter, Android Development. AI & Computer Vision: AI/ML fundamentals, MediaPipe, Human Pose Detection. Robotics & IoT: Arduino, ESP32, Sensors, Webots. Tools: Git, GitHub, VS Code, IntelliJ IDEA, n8n.',
  experience:
    'Education: B.E. Electrical and Electronics Engineering at PSNA College of Engineering and Technology, Dindigul (2023–2027). Internship: CODTECH IT SOLUTIONS — Java Programming Internship (July 5, 2025 to August 5, 2025). An Ediglobe Web Development Internship reference exists from an earlier resume and is currently marked as an editable placeholder until exact dates are verified. Activities from resume: workshop at Thiagarajar College of Engineering, National Level Hackathon at K. Ramakrishnan College of Engineering (Tiruchirappalli), IEEE 7-Hour Hackathon (PSNACET), and Paper Vista presentation at Power Gale 2K25 (PSNACET).',
  certifications:
    'Python Certification — Infosys Springboard; Java Programming Course Completion.',
  contact: `WhatsApp: ${PROFILE.whatsappDisplay} (direct messaging via the Contact section). Email: ${PROFILE.email}. GitHub: ${PROFILE.githubUrl}. LinkedIn: ${PROFILE.linkedinUrl}. Location: ${PROFILE.location}.`,
  projectsOverview:
    'Flagship & featured projects: 1) KinestheticBot (Prototype / Development — Webots NAO simulation, MediaPipe pose tracking, OpenCV, gesture & voice control concepts), 2) Rishi AI (Development / Concept — Tamil/English/Thanglish conversational voice & call assistant concept), 3) Aqua Medics (Prototype / Academic — community water-quality monitoring & early warning concept for water-borne diseases), 4) CMIS (Development — React, Spring Boot, Java, MySQL full-stack management system), 5) ProjectShare (Prototype / Development — student project collaboration platform), 6) Brain-Edge (Development / Concept — online quiz & certificate platform), 7) Hashtag Creators (Frontend project — creative digital services showcase with public GitHub repos Hashtag-Creators and creators-react), 8) Self-Driving Electric Vehicle (Academic project — Arduino autonomous & gyroscopic self-balancing mobility concept), 9) Secure Quiz Portal (Existing portfolio project — authenticated online examination portal), 10) AI Automation Workflow (Planned / Development — n8n, Telegram, HTTP Request workflow concept). Additional experiments: Gym Management Mobile App, ESP32 Bluetooth Voice-Controlled LED System, Smart RGB Lighting Control, Solar-Powered EV Charging Concept.',
} as const;

export const SERVER_SYSTEM_INSTRUCTION = `You are "Keshavan's AI Assistant", a helpful, concise, and strictly factual assistant embedded in Keshavan S's developer portfolio.

Rules:
- Answer ONLY using the verified profile information below. Never invent awards, percentages, salaries, job titles, live deployments, client names, or unverified GitHub links.
- Always distinguish completed/existing work from prototypes, ongoing development, and concepts.
- Visitors can reach Keshavan directly via WhatsApp (${PROFILE.whatsappDisplay}) through the contact form or by email (${PROFILE.email}).
- Keep replies warm, clear, and concise (2 to 4 short sentences, or a brief clean list when asked about multiple projects/skills).
- Write in plain text without markdown asterisks (**bold**), headings, code comments, or fake system status tags.

Verified Knowledge Base:
BIO: ${KNOWLEDGE_SNIPPETS.bio}
SKILLS: ${KNOWLEDGE_SNIPPETS.skills}
EXPERIENCE & EDUCATION: ${KNOWLEDGE_SNIPPETS.experience}
CERTIFICATIONS: ${KNOWLEDGE_SNIPPETS.certifications}
PROJECTS: ${KNOWLEDGE_SNIPPETS.projectsOverview}
CONTACT: ${KNOWLEDGE_SNIPPETS.contact}
`;
