/**
 * Selected Work & Coursework Section Component
 *
 * Fetches academic coursework and GitHub repository entries from the backend
 * REST API (GET /api/projects), supporting category filtering, multi-repository
 * GitHub access, and a detailed coursework modal.
 */

import { useEffect, useState, useCallback } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  FolderGit2,
  RefreshCw,
  X,
  AlertCircle,
  ChevronDown,
} from 'lucide-react';
import { fetchProjects } from '../services/api';
import { getSafeExternalUrl } from '../config/portfolioConfig';
import type { ProjectItem, RepositoryLink } from '../types/portfolio';

const FILTER_CATEGORIES = [
  'All',
  'Python & Data Science',
  'Algorithms & Problem Solving',
  'Programming Practice',
  'Artificial Intelligence',
] as const;

function getRepositoriesForItem(item: ProjectItem): RepositoryLink[] {
  if (item.repositories && item.repositories.length > 0) {
    return item.repositories.filter((repo) => Boolean(getSafeExternalUrl(repo.url)));
  }
  const fallbackUrl = getSafeExternalUrl(item.githubUrl);
  if (fallbackUrl) {
    return [{ name: 'GitHub Repository', url: fallbackUrl }];
  }
  return [];
}

/**
 * Fallback architectural visual if a category image fails to load.
 */
function CourseworkFallbackVisual({ category, title }: { category: string; title: string }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0B1528] via-[#10203B] to-[#0B232B] p-6 text-center">
      <svg
        aria-hidden="true"
        viewBox="0 0 240 140"
        className="h-28 w-48 opacity-80"
        fill="none"
      >
        <rect x="20" y="20" width="200" height="100" rx="10" stroke="#1E3A5F" strokeWidth="1.5" />
        <path
          d="M45 50 H115 M45 70 H165 M45 90 H135"
          stroke="#3B82F6"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="185" cy="50" r="8" stroke="#2DD4BF" strokeWidth="2" />
        <circle cx="185" cy="90" r="8" stroke="#60A5FA" strokeWidth="2" />
        <path d="M185 58 V82" stroke="#2DD4BF" strokeWidth="1.5" strokeDasharray="3 3" />
      </svg>
      <p className="mt-2 font-mono text-xs text-teal-300">{category}</p>
      <p className="mt-1 line-clamp-1 max-w-[220px] text-xs text-slate-400">{title}</p>
    </div>
  );
}

function CourseworkCardVisual({ project }: { project: ProjectItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!project.imageUrl || imgFailed) {
    return <CourseworkFallbackVisual category={project.category} title={project.title} />;
  }

  return (
    <img
      src={project.imageUrl}
      alt={`Technology visualization for ${project.title}`}
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [expandedReposCardId, setExpandedReposCardId] = useState<string | null>(null);

  const loadProjects = useCallback(async (category: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchProjects(category);
      setProjects(response.projects);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to fetch coursework entries from the server.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects(selectedCategory);
  }, [selectedCategory, loadProjects]);

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="border-b border-slate-800/70 bg-[#08101F] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-teal-300">
              03. Academic Repositories
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Selected Work &amp; Coursework
            </h2>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter coursework by category"
            className="flex flex-wrap items-center gap-1.5 self-start rounded-xl border border-slate-800 bg-[#0D1628] p-1"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-500 to-teal-400 text-slate-950 font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {[1, 2, 3, 4].map((skeleton) => (
              <div
                key={skeleton}
                className="overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0D1628] p-5"
              >
                <div className="aspect-[4/3] w-full animate-pulse rounded-xl bg-slate-800/60" />
                <div className="mt-5 h-5 w-2/3 animate-pulse rounded bg-slate-800/60" />
                <div className="mt-3 h-4 w-full animate-pulse rounded bg-slate-800/40" />
                <div className="mt-2 h-4 w-4/5 animate-pulse rounded bg-slate-800/40" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="mt-10 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" aria-hidden="true" />
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  Could not load coursework
                </h3>
                <p className="mt-1 text-sm text-rose-100">{error}</p>
                <button
                  type="button"
                  onClick={() => loadProjects(selectedCategory)}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg border border-rose-400/40 bg-rose-500/20 px-4 py-2 text-xs font-medium text-white hover:bg-rose-500/30"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  Try Again
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && projects.length === 0 && (
          <div className="mt-10 rounded-2xl border border-slate-800 bg-[#0D1628] p-10 text-center">
            <p className="font-display text-base font-semibold text-white">
              No coursework entries found in this category
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Try selecting another category or run{' '}
              <code className="font-mono text-xs text-teal-300">npm run seed</code> to
              sync MongoDB.
            </p>
          </div>
        )}

        {/* Four-Card Coursework Grid */}
        {!loading && !error && projects.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {projects.map((project, index) => {
              const cardId = project._id || project.slug;
              const repos = getRepositoriesForItem(project);
              const isMultiRepo = repos.length > 1;
              const isExpanded = expandedReposCardId === cardId;

              return (
                <motion.article
                  key={cardId}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0D1628] transition-colors duration-150 hover:border-teal-400/40"
                >
                  {/* 4:3 Category Visual */}
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-800/80 bg-[#091120]">
                    <CourseworkCardVisual project={project} />
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 font-mono text-xs text-slate-400 tabular-nums">
                        <span className="text-teal-300">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{repos.length} {repos.length === 1 ? 'Repository' : 'Repositories'}</span>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-white">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                        {project.summary}
                      </p>

                      <p className="mt-4 text-xs text-slate-400">
                        {project.techStack.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-slate-800/80 pt-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800/80 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-500/20 hover:text-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                        >
                          View Details
                        </button>

                        {/* Single-Repo GitHub Link or Multi-Repo Toggle */}
                        {!isMultiRepo && repos[0] && (
                          <a
                            href={getSafeExternalUrl(repos[0].url)!}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/90 bg-[#070D19] px-3.5 py-2 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-teal-400/50 hover:text-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                          >
                            <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                            GitHub
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}

                        {isMultiRepo && (
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() =>
                              setExpandedReposCardId(isExpanded ? null : cardId)
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/90 bg-[#070D19] px-3.5 py-2 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-teal-400/50 hover:text-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                          >
                            <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                            GitHub ({repos.length})
                            <ChevronDown
                              className={`h-3.5 w-3.5 transition-transform duration-150 ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        )}
                      </div>

                      {/* Expandable Repository List for Multi-Repository Coursework */}
                      {isMultiRepo && isExpanded && (
                        <ul className="mt-3 space-y-1.5 border-t border-slate-800/70 pt-3">
                          {repos.map((repo) => {
                            const safeUrl = getSafeExternalUrl(repo.url);
                            if (!safeUrl) return null;
                            return (
                              <li key={repo.name}>
                                <a
                                  href={safeUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-[#070D19] px-3 py-2 text-xs text-slate-200 transition-colors hover:border-teal-400/50 hover:text-teal-300"
                                >
                                  <span className="truncate font-mono">{repo.name}</span>
                                  <ArrowUpRight
                                    className="h-3.5 w-3.5 shrink-0 text-slate-400"
                                    aria-hidden="true"
                                  />
                                </a>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Coursework Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700 bg-[#0D1628] p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-teal-300 tabular-nums">
                  {activeProject.category} · {activeProject.year}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-2xl font-bold text-white"
                >
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close coursework details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#070D19] text-slate-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-800 bg-[#070D19]">
              <CourseworkCardVisual project={activeProject} />
            </div>

            <p className="mt-6 text-base leading-relaxed text-slate-300">
              {activeProject.description}
            </p>

            {activeProject.highlights.length > 0 && (
              <div className="mt-6 border-t border-slate-800 pt-5">
                <h4 className="font-display text-sm font-semibold text-white">
                  Coursework Coverage
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  {activeProject.highlights.map((note, idx) => (
                    <li key={idx} className="flex items-baseline gap-2.5">
                      <span className="text-teal-400" aria-hidden="true">
                        —
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 border-t border-slate-800 pt-5">
              <p className="text-xs font-medium text-slate-400">GitHub Repositories</p>
              <div className="mt-3 flex flex-col gap-2">
                {getRepositoriesForItem(activeProject).map((repo) => {
                  const safeUrl = getSafeExternalUrl(repo.url);
                  if (!safeUrl) return null;
                  return (
                    <a
                      key={repo.name}
                      href={safeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between gap-3 rounded-lg border border-slate-700 bg-[#070D19] px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-teal-400/50 hover:text-teal-300"
                    >
                      <span className="flex items-center gap-2 truncate font-mono">
                        <FolderGit2 className="h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
                        <span className="truncate">{repo.name}</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end border-t border-slate-800 pt-5">
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="rounded-lg bg-gradient-to-r from-blue-500 to-teal-400 px-5 py-2.5 text-xs font-semibold text-slate-950 hover:brightness-110"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
