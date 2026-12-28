import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ExternalLink,
  GitFork,
  Github,
  RefreshCw,
  Star,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  computeLanguageBreakdown,
  isSafeHref,
  type GitHubRepoSummary,
} from '../utils/assistantMatcher';

interface GitHubPayload {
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
  repos: GitHubRepoSummary[];
  events: Array<{
    id: string;
    type: string;
    repoName: string;
    createdAt: string;
    summary: string;
  }>;
  fetchedAt: string;
  cached?: boolean;
}

const SESSION_CACHE_KEY = 'keshavan-github-cache-v1';
const SESSION_CACHE_TTL_MS = 5 * 60 * 1000;

interface GitHubSectionProps {
  onReposLoaded?: (count: number) => void;
}

export function GitHubSection({ onReposLoaded }: GitHubSectionProps) {
  const [data, setData] = useState<GitHubPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadGitHub = useCallback(
    async (bypassCache = false) => {
      setLoading(true);
      setError(null);

      if (!bypassCache) {
        try {
          const cachedRaw = sessionStorage.getItem(SESSION_CACHE_KEY);
          if (cachedRaw) {
            const parsed = JSON.parse(cachedRaw) as { savedAt: number; payload: GitHubPayload };
            if (Date.now() - parsed.savedAt < SESSION_CACHE_TTL_MS && parsed.payload?.repos) {
              setData(parsed.payload);
              onReposLoaded?.(parsed.payload.repos.length);
              setLoading(false);
              return;
            }
          }
        } catch {
          // ignore storage errors
        }
      }

      try {
        const res = await fetch('/api/github', { signal: AbortSignal.timeout(10000) });
        if (res.ok && res.headers.get('content-type')?.includes('application/json')) {
          const payload = (await res.json()) as GitHubPayload;
          setData(payload);
          onReposLoaded?.(payload.repos.length);
          try {
            sessionStorage.setItem(
              SESSION_CACHE_KEY,
              JSON.stringify({ savedAt: Date.now(), payload }),
            );
          } catch {
            // ignore
          }
          setLoading(false);
          return;
        }
        // If running statically (e.g., GitHub Pages without Node backend), query public GitHub API directly
        const fallbackErr = res.headers.get('content-type')?.includes('application/json')
          ? ((await res.json()) as { error?: string }).error
          : null;
        if (res.status === 429) {
          throw new Error(fallbackErr || 'GitHub API rate limit reached.');
        }

        const [uRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.githubUsername}`),
          fetch(`https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=100&sort=updated`),
        ]);
        if (!uRes.ok || !rRes.ok) {
          throw new Error(fallbackErr || 'Unable to load public GitHub repositories right now.');
        }
        const u = (await uRes.json()) as Record<string, unknown>;
        const rawRepos = (await rRes.json()) as Array<Record<string, unknown>>;
        const payload: GitHubPayload = {
          profile: {
            login: String(u.login || PROFILE.githubUsername),
            avatarUrl: String(u.avatar_url || ''),
            htmlUrl: String(u.html_url || PROFILE.githubUrl),
            publicRepos: Number(u.public_repos ?? rawRepos.length),
            followers: Number(u.followers ?? 0),
            following: Number(u.following ?? 0),
            createdAt: String(u.created_at || ''),
            bio: typeof u.bio === 'string' ? u.bio : null,
          },
          repos: rawRepos.map((r) => {
            const name = String(r.name || '');
            const hasPages = Boolean(r.has_pages);
            return {
              id: Number(r.id || 0),
              name,
              description:
                typeof r.description === 'string' && r.description.trim()
                  ? r.description.trim()
                  : null,
              htmlUrl: String(r.html_url || PROFILE.githubUrl),
              homepage: typeof r.homepage === 'string' ? r.homepage : null,
              language: typeof r.language === 'string' ? r.language : null,
              stars: Number(r.stargazers_count || 0),
              forks: Number(r.forks_count || 0),
              hasPages,
              pushedAt: String(r.pushed_at || ''),
              updatedAt: String(r.updated_at || ''),
              topics: Array.isArray(r.topics) ? r.topics.map(String) : [],
              pagesUrl: hasPages
                ? `https://kesh-2006-vnr.github.io/${encodeURIComponent(name)}/`
                : null,
            };
          }),
          events: [],
          fetchedAt: new Date().toISOString(),
        };
        setData(payload);
        onReposLoaded?.(payload.repos.length);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to fetch live GitHub data right now.',
        );
      } finally {
        setLoading(false);
      }
    },
    [onReposLoaded],
  );

  useEffect(() => {
    void loadGitHub(false);
  }, [loadGitHub]);

  const languageStats = useMemo(
    () => (data ? computeLanguageBreakdown(data.repos) : []),
    [data],
  );
  const totalTaggedRepos = useMemo(
    () => languageStats.reduce((sum, item) => sum + item.count, 0),
    [languageStats],
  );
  const totalStars = useMemo(
    () => (data ? data.repos.reduce((sum, r) => sum + r.stars, 0) : 0),
    [data],
  );

  return (
    <section
      id="github"
      className="relative py-24 sm:py-32 border-t border-[#171923]/[0.06] dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#5577FF] dark:text-[#8CA4FF] mb-3">
              Open Source &amp; Repositories
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-[#171923] dark:text-[#EEF0F6]">
              Live From GitHub
            </h2>
            <p className="mt-4 text-base text-[#5B6478] dark:text-[#9BA4BA] leading-[1.68]">
              Fetched directly from the official GitHub REST API for{' '}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#171923] dark:text-[#EEF0F6] hover:text-[#5577FF] dark:hover:text-[#8CA4FF] underline decoration-[#5577FF]/35 underline-offset-4"
              >
                @{PROFILE.githubUsername}
              </a>
              . No placeholder repositories or fabricated contribution graphs.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => void loadGitHub(true)}
              disabled={loading}
              aria-label="Refresh GitHub repositories"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/80 dark:bg-[#141928]/80 border border-[#171923]/[0.08] dark:border-white/[0.1] px-3.5 py-2 text-xs font-medium text-[#171923] dark:text-[#EEF0F6] hover:border-[#5577FF]/45 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#171923] dark:bg-[#5577FF] px-4 py-2 text-xs font-medium text-white hover:bg-[#5577FF] dark:hover:bg-[#6F8CFF] transition-colors whitespace-nowrap"
            >
              <Github className="h-3.5 w-3.5" />
              View Profile
            </a>
          </div>
        </div>

        {/* Loading state */}
        {loading && !data && (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" aria-busy="true">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-40 rounded-2xl glass-panel animate-pulse bg-[#EAE6FF]/20 dark:bg-white/[0.03]"
              />
            ))}
          </div>
        )}

        {/* Error state */}
        {!loading && error && !data && (
          <div className="mt-10 rounded-3xl glass-panel p-8 sm:p-10 text-center">
            <p className="text-sm font-medium text-[#171923] dark:text-[#EEF0F6]">{error}</p>
            <p className="mt-2 text-xs text-[#5B6478] dark:text-[#9BA4BA]">
              You can retry or browse the repositories directly on GitHub.
            </p>
            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => void loadGitHub(true)}
                className="rounded-xl bg-[#171923] dark:bg-[#5577FF] px-4 py-2 text-xs font-medium text-white"
              >
                Try Again
              </button>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-[#171923]/12 dark:border-white/15 px-4 py-2 text-xs font-medium text-[#171923] dark:text-[#EEF0F6]"
              >
                Open GitHub
              </a>
            </div>
          </div>
        )}

        {/* Real loaded GitHub stats + repositories */}
        {data && (
          <>
            {/* Real summary strip */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="rounded-2xl glass-panel p-5">
                <p className="text-xs text-[#5B6478] dark:text-[#9BA4BA]">Public Repositories</p>
                <p className="mt-1 font-display text-3xl font-bold tabular-nums text-[#171923] dark:text-[#EEF0F6]">
                  {data.profile.publicRepos}
                </p>
              </div>
              <div className="rounded-2xl glass-panel p-5">
                <p className="text-xs text-[#5B6478] dark:text-[#9BA4BA]">Followers</p>
                <p className="mt-1 font-display text-3xl font-bold tabular-nums text-[#171923] dark:text-[#EEF0F6]">
                  {data.profile.followers}
                </p>
              </div>
              <div className="rounded-2xl glass-panel p-5">
                <p className="text-xs text-[#5B6478] dark:text-[#9BA4BA]">Total Stars</p>
                <p className="mt-1 font-display text-3xl font-bold tabular-nums text-[#171923] dark:text-[#EEF0F6]">
                  {totalStars}
                </p>
              </div>
              <div className="rounded-2xl glass-panel p-5">
                <p className="text-xs text-[#5B6478] dark:text-[#9BA4BA]">Member Since</p>
                <p className="mt-1 font-display text-3xl font-bold tabular-nums text-[#171923] dark:text-[#EEF0F6]">
                  {data.profile.createdAt ? new Date(data.profile.createdAt).getFullYear() : '—'}
                </p>
              </div>
            </div>

            {/* Real language breakdown across public repos */}
            {languageStats.length > 0 && (
              <div className="mt-6 rounded-2xl glass-panel p-6">
                <p className="text-xs font-medium text-[#5B6478] dark:text-[#9BA4BA] mb-3">
                  Primary Languages Across Public Repositories
                </p>
                <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#171923]/[0.06] dark:bg-white/[0.08]">
                  {languageStats.map((item, idx) => {
                    const colors = ['#5577FF', '#9B72F2', '#7090FF', '#B596F7', '#4B5563', '#8B94A7'];
                    const pct = (item.count / Math.max(1, totalTaggedRepos)) * 100;
                    return (
                      <div
                        key={item.language}
                        title={`${item.language}: ${item.count}`}
                        style={{
                          width: `${pct}%`,
                          backgroundColor: colors[idx % colors.length],
                        }}
                      />
                    );
                  })}
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#5B6478] dark:text-[#9BA4BA]">
                  {languageStats.map((item, idx) => {
                    const colors = ['#5577FF', '#9B72F2', '#7090FF', '#B596F7', '#4B5563', '#8B94A7'];
                    return (
                      <span key={item.language} className="inline-flex items-center gap-1.5">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: colors[idx % colors.length] }}
                          aria-hidden="true"
                        />
                        <span className="text-[#171923] dark:text-[#EEF0F6] font-medium">
                          {item.language}
                        </span>
                        <span className="font-mono tabular-nums">{item.count}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Repositories grid */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.repos.map((repo, idx) => (
                <motion.a
                  key={repo.id}
                  href={isSafeHref(repo.htmlUrl) ? repo.htmlUrl : PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.25) }}
                  className="group rounded-2xl glass-panel p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-[#5577FF]/40"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-base font-semibold text-[#171923] dark:text-[#EEF0F6] group-hover:text-[#5577FF] dark:group-hover:text-[#8CA4FF] transition-colors truncate">
                        {repo.name}
                      </h3>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#5B6478] dark:text-[#9BA4BA] opacity-60 group-hover:opacity-100 group-hover:text-[#5577FF] transition-all" />
                    </div>
                    <p className="mt-2 text-xs leading-[1.6] text-[#5B6478] dark:text-[#9BA4BA] line-clamp-2">
                      {repo.description || 'Public repository on GitHub.'}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#171923]/[0.06] dark:border-white/[0.06] flex items-center justify-between gap-2 text-xs text-[#5B6478] dark:text-[#9BA4BA]">
                    <div className="flex items-center gap-3 min-w-0">
                      {repo.language && (
                        <span className="truncate font-medium text-[#171923]/85 dark:text-[#EEF0F6]/85">
                          {repo.language}
                        </span>
                      )}
                      {repo.hasPages && (
                        <span className="text-[#5577FF] dark:text-[#8CA4FF] shrink-0">Pages</span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 font-mono tabular-nums shrink-0">
                      <span className="inline-flex items-center gap-1" title="Stars">
                        <Star className="h-3 w-3" />
                        {repo.stars}
                      </span>
                      <span className="inline-flex items-center gap-1" title="Forks">
                        <GitFork className="h-3 w-3" />
                        {repo.forks}
                      </span>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Recent public activity when available */}
            {data.events.length > 0 && (
              <div className="mt-8 rounded-2xl glass-panel p-6">
                <h3 className="font-display text-sm font-semibold text-[#171923] dark:text-[#EEF0F6] flex items-center gap-2 mb-4">
                  <Activity className="h-4 w-4 text-[#5577FF]" />
                  Recent Public Activity
                </h3>
                <ul className="divide-y divide-[#171923]/[0.06] dark:divide-white/[0.06]">
                  {data.events.map((ev) => (
                    <li
                      key={ev.id}
                      className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                    >
                      <span className="text-[#171923] dark:text-[#EEF0F6]">{ev.summary}</span>
                      <span className="font-mono tabular-nums text-[#5B6478] dark:text-[#9BA4BA]">
                        {new Date(ev.createdAt).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
