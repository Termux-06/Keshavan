import { KNOWLEDGE_SNIPPETS, PROFILE } from '../data/verifiedKnowledge';

export interface GitHubRepoSummary {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  hasPages: boolean;
  pushedAt: string;
  updatedAt: string;
  topics: string[];
  pagesUrl: string | null;
}

export interface GitHubLanguageBreakdown {
  language: string;
  count: number;
}

/**
 * Validates external URLs strictly to http:, https:, or mailto: to prevent unsafe schemes.
 */
export function isSafeHref(raw: string | undefined | null): boolean {
  if (!raw) return false;
  if (raw.startsWith('#') || raw.startsWith('./') || raw.startsWith('/')) return true;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:';
  } catch {
    return false;
  }
}

/**
 * Builds a deterministic mailto link pre-populated with validated inquiry details.
 */
export function buildMailtoHref(subject: string, body: string): string {
  const params = new URLSearchParams({ subject, body });
  return `mailto:${PROFILE.email}?${params.toString().replace(/\+/g, '%20')}`;
}

/**
 * Builds a deterministic wa.me deep link pre-populated with validated inquiry details.
 */
export function buildWhatsAppHref(
  name: string,
  email: string,
  subject: string,
  message: string,
): string {
  const text = [
    'Hi Keshavan,',
    '',
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    `Subject: ${subject.trim()}`,
    '',
    'Message:',
    message.trim(),
  ].join('\n');
  return `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/**
 * Aggregates real language counts across fetched public GitHub repositories.
 */
export function computeLanguageBreakdown(repos: GitHubRepoSummary[]): GitHubLanguageBreakdown[] {
  const counts = new Map<string, number>();
  for (const repo of repos) {
    if (!repo.language) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([language, count]) => ({ language, count }))
    .sort((a, b) => b.count - a.count || a.language.localeCompare(b.language));
}

/**
 * Filters projects by category label while always returning full list for "All".
 */
export function filterItemsByCategory<T extends { filters: string[] }>(
  items: T[],
  activeCategory: string,
): T[] {
  if (activeCategory === 'All') return items;
  return items.filter((item) => item.filters.includes(activeCategory));
}

/**
 * Local deterministic knowledge-base responder for Keshavan's AI Assistant.
 * Guarantees accurate, grounded answers even when no external LLM API is connected.
 */
export function answerFromKnowledgeBase(
  query: string,
  liveReposCount?: number,
): string {
  const q = query.trim().toLowerCase();

  if (!q) {
    return `Ask me about ${PROFILE.name}, his education, technical skills, projects like KinestheticBot or Aqua Medics, certifications, GitHub repositories, or how to get in touch.`;
  }

  if (/(phone|number|mobile|call\s+him|whatsapp)/.test(q)) {
    return `You can message ${PROFILE.name} directly on WhatsApp (${PROFILE.whatsappDisplay}) using the contact form below, email him at ${PROFILE.email}, or connect on LinkedIn (${PROFILE.linkedinUrl}).`;
  }

  if (/(kinesthetic|nao|webots|pose|gesture)/.test(q)) {
    return 'KinestheticBot (Prototype / Development) is a flagship human-interactive robotics simulation built around Python, MediaPipe, OpenCV, and Webots NAO. Human pose landmark tracking and gesture-mapping prototypes are underway, while full action recognition and voice-command orchestration are planned enhancements.';
  }

  if (/(rishi|voice|thanglish|tamil|call\s*assistant)/.test(q)) {
    return 'Rishi AI (Development / Concept) is an AI voice assistant concept designed for natural conversations across Tamil, English, and Thanglish, along with a call-assistant workflow. It is currently in the concept and architecture stage rather than a deployed live calling service.';
  }

  if (/(aqua|water|medics|disease|turbidity|tds)/.test(q)) {
    return 'Aqua Medics (Prototype / Academic Project) stands for "Smart Community Health Monitoring and Early Warning System for Water-Borne Diseases". It explores tracking pH, temperature, turbidity, and TDS alongside community reporting and dashboard concepts. Real-world hospital deployment and disease prediction are not claimed as operational yet.';
  }

  if (/(cmis|spring\s*boot|mysql)/.test(q)) {
    return 'CMIS (Development) is a full-stack management system learning project built with React, Spring Boot, Java, and MySQL, practicing clean REST API and database integration.';
  }

  if (/(projectshare|project\s*share)/.test(q)) {
    return 'ProjectShare (Prototype / Development) is a React platform concept connecting students and creators with hardware and software categories, structured requirements, tech stacks, and planned file sharing.';
  }

  if (/(brain|edge|quiz\s*portal|secure\s*quiz)/.test(q)) {
    return 'There are two quiz-related items: Secure Quiz Portal is an existing portfolio project focused on authenticated, assigned-only exams; Brain-Edge (Development / Concept) explores online quizzes paired with automated certificate generation.';
  }

  if (/(hashtag|creator)/.test(q)) {
    return 'Hashtag Creators is a real frontend project showcasing web development, photo/video editing, drawing, and digital design. Its source repositories are publicly available on GitHub as Hashtag-Creators and creators-react.';
  }

  if (/(self[\s-]*driving|electric\s*vehicle|gyro|mobility|\bev\b)/.test(q)) {
    return 'Self-Driving Electric Vehicle is an academic engineering project exploring accessibility-focused electric mobility with Arduino, sensors, and gyroscopic self-balancing concepts.';
  }

  if (/(n8n|automation|telegram|workflow)/.test(q)) {
    return 'AI Automation Workflow (Planned / Development) explores n8n, Telegram, and HTTP Request workflows for AI-assisted content drafting with human approval steps. Social publishing and AI video generation are planned and not yet live.';
  }

  if (/(certif|infosys|springboard|course)/.test(q)) {
    return `Verified certifications from Keshavan's portfolio and resume: ${KNOWLEDGE_SNIPPETS.certifications}`;
  }

  if (/(educat|college|degree|psna|dindigul|study|student|year)/.test(q)) {
    return `${PROFILE.name} is pursuing ${PROFILE.education.degree} at ${PROFILE.education.college} (${PROFILE.education.duration}).`;
  }

  if (/(intern|experience|codtech|ediglobe|work|hackathon|workshop)/.test(q)) {
    return KNOWLEDGE_SNIPPETS.experience;
  }

  if (/(github|repo|open\s*source|code)/.test(q)) {
    const repoNote =
      typeof liveReposCount === 'number' && liveReposCount > 0
        ? ` The portfolio is currently displaying ${liveReposCount} live public repositories from GitHub.`
        : '';
    return `You can explore Keshavan's public code at ${PROFILE.githubUrl}.${repoNote} Notable repositories include creators-react, Hashtag-Creators, Programming-Quiz, My-Profile, Beulah_Whatsapp_bot, and GPS.`;
  }

  if (/(contact|email|hire|reach|linkedin|connect|collaborat)/.test(q)) {
    return KNOWLEDGE_SNIPPETS.contact;
  }

  if (/(skill|tech|stack|language|python|java|react|flutter|arduino|esp32|tool)/.test(q)) {
    return `Technologies linked to Keshavan's projects and learning interests — ${KNOWLEDGE_SNIPPETS.skills}`;
  }

  if (/(project|build|built|portfolio|work|app)/.test(q)) {
    return KNOWLEDGE_SNIPPETS.projectsOverview;
  }

  if (/(who|about|keshavan|hello|hi\b|hey\b|bio|intro|mission)/.test(q)) {
    return `${KNOWLEDGE_SNIPPETS.bio} His mission: ${PROFILE.mission}`;
  }

  return `I'm grounded strictly in Keshavan's verified portfolio details. Try asking about his background, skills, KinestheticBot, Rishi AI, Aqua Medics, internships, certifications, GitHub repos, or contact details (${PROFILE.email}).`;
}
