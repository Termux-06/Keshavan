import express, { type Request, type Response } from 'express';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { z } from 'zod';
import { GoogleGenAI } from '@google/genai';
import { PROFILE, SERVER_SYSTEM_INSTRUCTION } from './src/data/verifiedKnowledge';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

app.set('trust proxy', 1);
app.use(express.json({ limit: '64kb' }));

// --- Simple in-memory rate limiter for public API routes ---
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(key);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (bucket.count >= maxRequests) return false;
  bucket.count += 1;
  return true;
}

// --- Shared Gemini client (server-side only) ---
const geminiApiKey = process.env.GEMINI_API_KEY?.trim();
const ai =
  geminiApiKey && geminiApiKey !== 'MY_GEMINI_API_KEY'
    ? new GoogleGenAI({
        apiKey: geminiApiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      })
    : null;

// --- GitHub API Proxy with 10-minute cache & graceful error reporting ---
interface GitHubCacheEntry {
  data: {
    profile: {
      login: string;
      avatarUrl: string;
      htmlUrl: string;
      publicRepos: number;
      followers: number;
      following: number;
      createdAt: string;
      bio: string | null;
    };
    repos: Array<{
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
    }>;
    events: Array<{
      id: string;
      type: string;
      repoName: string;
      createdAt: string;
      summary: string;
    }>;
    fetchedAt: string;
  };
  expiresAt: number;
}

let githubCache: GitHubCacheEntry | null = null;
const GITHUB_CACHE_TTL_MS = 10 * 60 * 1000;

function formatGitHubEvent(ev: {
  id?: string;
  type?: string;
  repo?: { name?: string };
  created_at?: string;
  payload?: { ref_type?: string; commits?: unknown[]; action?: string };
}): { id: string; type: string; repoName: string; createdAt: string; summary: string } | null {
  if (!ev.id || !ev.type || !ev.repo?.name || !ev.created_at) return null;
  const repoShort = ev.repo.name.replace(/^Kesh-2006-VNR\//i, '');
  let summary = `Activity on ${repoShort}`;
  if (ev.type === 'PushEvent') {
    const count = Array.isArray(ev.payload?.commits) ? ev.payload!.commits.length : 0;
    summary = count > 0 ? `Pushed ${count} commit${count === 1 ? '' : 's'} to ${repoShort}` : `Updated ${repoShort}`;
  } else if (ev.type === 'CreateEvent') {
    summary = `Created ${ev.payload?.ref_type || 'resource'} in ${repoShort}`;
  } else if (ev.type === 'WatchEvent') {
    summary = `Starred ${repoShort}`;
  } else if (ev.type === 'ForkEvent') {
    summary = `Forked ${repoShort}`;
  } else if (ev.type === 'PublicEvent') {
    summary = `Made ${repoShort} public`;
  }
  return {
    id: ev.id,
    type: ev.type,
    repoName: repoShort,
    createdAt: ev.created_at,
    summary,
  };
}

app.get('/api/github', async (_req: Request, res: Response) => {
  const now = Date.now();
  if (githubCache && now < githubCache.expiresAt) {
    res.setHeader('Cache-Control', 'public, max-age=300');
    return res.json({ ...githubCache.data, cached: true });
  }

  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'keshavan-portfolio',
  };
  const ghToken = process.env.GITHUB_TOKEN?.trim();
  if (ghToken) {
    headers.Authorization = `Bearer ${ghToken}`;
  }

  const username = PROFILE.githubUsername;
  try {
    const [profileRes, reposRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers,
        signal: AbortSignal.timeout(9000),
      }),
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`, {
        headers,
        signal: AbortSignal.timeout(9000),
      }),
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=10`, {
        headers,
        signal: AbortSignal.timeout(9000),
      }),
    ]);

    if (profileRes.status === 403 || reposRes.status === 403) {
      if (githubCache) {
        return res.json({ ...githubCache.data, cached: true, stale: true });
      }
      return res.status(429).json({
        error: 'GitHub API rate limit reached. Please try again shortly or visit the profile directly.',
      });
    }

    if (!profileRes.ok || !reposRes.ok) {
      if (githubCache) {
        return res.json({ ...githubCache.data, cached: true, stale: true });
      }
      return res.status(502).json({
        error: 'Unable to reach GitHub right now. Visit GitHub directly to view live repositories.',
      });
    }

    const rawProfile = (await profileRes.json()) as Record<string, unknown>;
    const rawRepos = (await reposRes.json()) as Array<Record<string, unknown>>;
    const rawEvents = eventsRes.ok ? ((await eventsRes.json()) as Array<Record<string, unknown>>) : [];

    const repos = rawRepos
      .filter((r) => r && r.private !== true)
      .map((r) => {
        const name = String(r.name || '');
        const hasPages = Boolean(r.has_pages);
        return {
          id: Number(r.id || 0),
          name,
          description: typeof r.description === 'string' && r.description.trim() ? r.description.trim() : null,
          htmlUrl: String(r.html_url || PROFILE.githubUrl),
          homepage: typeof r.homepage === 'string' && r.homepage.trim() ? r.homepage.trim() : null,
          language: typeof r.language === 'string' ? r.language : null,
          stars: Number(r.stargazers_count || 0),
          forks: Number(r.forks_count || 0),
          hasPages,
          pushedAt: String(r.pushed_at || r.updated_at || ''),
          updatedAt: String(r.updated_at || ''),
          topics: Array.isArray(r.topics) ? r.topics.map(String) : [],
          pagesUrl: hasPages ? `https://kesh-2006-vnr.github.io/${encodeURIComponent(name)}/` : null,
        };
      });

    const events = rawEvents
      .map((ev) => formatGitHubEvent(ev as Parameters<typeof formatGitHubEvent>[0]))
      .filter((e): e is NonNullable<typeof e> => e !== null)
      .slice(0, 6);

    const payload = {
      profile: {
        login: String(rawProfile.login || username),
        avatarUrl: String(rawProfile.avatar_url || ''),
        htmlUrl: String(rawProfile.html_url || PROFILE.githubUrl),
        publicRepos: Number(rawProfile.public_repos ?? repos.length),
        followers: Number(rawProfile.followers ?? 0),
        following: Number(rawProfile.following ?? 0),
        createdAt: String(rawProfile.created_at || ''),
        bio: typeof rawProfile.bio === 'string' && rawProfile.bio.trim() ? rawProfile.bio.trim() : null,
      },
      repos,
      events,
      fetchedAt: new Date().toISOString(),
    };

    githubCache = { data: payload, expiresAt: now + GITHUB_CACHE_TTL_MS };
    res.setHeader('Cache-Control', 'public, max-age=300');
    return res.json({ ...payload, cached: false });
  } catch {
    if (githubCache) {
      return res.json({ ...githubCache.data, cached: true, stale: true });
    }
    return res.status(502).json({
      error: 'Network error while fetching GitHub data. Please try again later.',
    });
  }
});

// --- AI Assistant Chat Route (Gemini Interactions API with explicit mode reporting) ---
const chatSchema = z.object({
  message: z.string().trim().min(1).max(600),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().max(1200),
      }),
    )
    .max(8)
    .optional(),
});

app.post('/api/chat', async (req: Request, res: Response) => {
  const clientIp = req.ip || 'unknown';
  if (!checkRateLimit(`chat:${clientIp}`, 20, 60_000)) {
    return res.status(429).json({
      error: 'Too many messages right now. Please wait a moment and try again.',
    });
  }

  const parsed = chatSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Please enter a short question (1 to 600 characters).' });
  }

  if (!ai) {
    return res.json({
      available: false,
      source: 'local-required',
      message: 'Live AI service is not configured on this host. Use the local knowledge base.',
    });
  }

  try {
    const contextLines = (parsed.data.history ?? [])
      .slice(-6)
      .map((m) => `${m.role === 'user' ? 'Visitor' : 'Assistant'}: ${m.content}`)
      .join('\n');

    const promptInput = contextLines
      ? `Recent conversation:\n${contextLines}\n\nVisitor: ${parsed.data.message}`
      : parsed.data.message;

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: promptInput,
      system_instruction: SERVER_SYSTEM_INSTRUCTION,
      generation_config: {
        thinking_level: 'low',
      },
      store: false,
    });

    const reply = interaction.output_text?.trim();
    if (!reply) {
      return res.status(502).json({
        error: 'Assistant returned an empty response. Falling back to verified portfolio FAQ.',
      });
    }

    return res.json({
      available: true,
      source: 'gemini',
      reply,
    });
  } catch (err) {
    console.error('Gemini chat error:', err instanceof Error ? err.message : 'Unknown error');
    return res.status(502).json({
      error: 'Live AI response is temporarily unavailable. Check Settings > Secrets if the key needs attention.',
    });
  }
});

// --- Contact Form Route (validated, honeypot-protected, honest delivery status) ---
const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(80),
  email: z.string().trim().email('Please enter a valid email address.').max(120),
  subject: z.string().trim().min(3, 'Please enter a subject.').max(120),
  message: z.string().trim().min(12, 'Message must be at least 12 characters.').max(2000),
  website: z.string().max(200).optional(), // honeypot
});

function isSafeWebhookUrl(rawUrl: string): boolean {
  try {
    const u = new URL(rawUrl);
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return false;
    const host = u.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '169.254.169.254' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

app.post('/api/contact', async (req: Request, res: Response) => {
  const clientIp = req.ip || 'unknown';
  if (!checkRateLimit(`contact:${clientIp}`, 5, 10 * 60_000)) {
    return res.status(429).json({
      error: 'Please wait a few minutes before sending another message.',
    });
  }

  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return res.status(400).json({
      error: firstIssue?.message || 'Please check the form fields and try again.',
    });
  }

  // Honeypot triggered: pretend nothing happened without forwarding/saving spam
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return res.status(400).json({ error: 'Submission could not be processed.' });
  }

  const { name, email, subject, message } = parsed.data;
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

  if (webhookUrl && isSafeWebhookUrl(webhookUrl)) {
    try {
      const hookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          submittedAt: new Date().toISOString(),
          source: 'keshavan-portfolio',
        }),
        signal: AbortSignal.timeout(8000),
      });

      if (!hookRes.ok) {
        return res.status(502).json({
          error: `Message relay returned an error (${hookRes.status}). Please email ${PROFILE.email} directly.`,
        });
      }

      return res.json({
        delivered: true,
        deliveryMode: 'webhook',
        message: 'Your message has been delivered. Keshavan will respond by email.',
      });
    } catch {
      return res.status(502).json({
        error: `Could not reach the message relay right now. Please email ${PROFILE.email} directly.`,
      });
    }
  }

  // Save honestly to local server inbox directory (never claim an email was sent when no relay is configured)
  try {
    const inboxDir = path.resolve(__dirname, 'data');
    if (!fs.existsSync(inboxDir)) {
      fs.mkdirSync(inboxDir, { recursive: true });
    }
    const inboxPath = path.resolve(inboxDir, 'inquiries.json');
    if (!inboxPath.startsWith(inboxDir + path.sep)) {
      throw new Error('Invalid storage path');
    }

    let existing: Array<Record<string, string>> = [];
    if (fs.existsSync(inboxPath)) {
      try {
        existing = JSON.parse(fs.readFileSync(inboxPath, 'utf8'));
        if (!Array.isArray(existing)) existing = [];
      } catch {
        existing = [];
      }
    }

    existing.push({
      id: `${Date.now()}`,
      name,
      email,
      subject,
      message,
      submittedAt: new Date().toISOString(),
    });
    fs.writeFileSync(inboxPath, JSON.stringify(existing.slice(-200), null, 2), 'utf8');

    return res.json({
      delivered: false,
      savedToInbox: true,
      deliveryMode: 'inbox',
      message: `Your inquiry has been saved to this site's inbox. Because no external email relay is connected yet, you can also send it directly to ${PROFILE.email} below.`,
    });
  } catch {
    return res.status(500).json({
      error: `Message could not be saved right now. Please email ${PROFILE.email} directly.`,
    });
  }
});

// --- Frontend Serving (Vite dev middleware vs static dist) ---
async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
        watch: null,
      },
      appType: 'spa',
    });

    // Serve a clean WebSocket-free /@vite/client shim when HMR is disabled so proxied
    // environments never log failed ws://localhost:24678 connections or unhandled rejections.
    app.get('/@vite/client', (_req: Request, res: Response) => {
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.send(`
const sheetsMap = new Map();
export function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    style.textContent = content;
    document.head.appendChild(style);
    sheetsMap.set(id, style);
  } else {
    style.textContent = content;
  }
}
export function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    document.head.removeChild(style);
    sheetsMap.delete(id);
  }
}
export function injectQuery(url, queryToInject) {
  if (!url.startsWith('.') && !url.startsWith('/')) return url;
  const [pathAndSearch, hash] = url.split('#');
  const [pathname, search] = pathAndSearch.split('?');
  return pathname + '?' + queryToInject + (search ? '&' + search : '') + (hash ? '#' + hash : '');
}
export function createHotContext() {
  return {
    data: {},
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    invalidate() {},
    on() {},
    off() {},
    send() {},
  };
}
export class ErrorOverlay extends HTMLElement {}
`);
    });

    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
