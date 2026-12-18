/**
 * Achievements & Certifications Section Component
 *
 * Divided into two visually distinct subsections:
 *  A. Hackathons & Achievements — recognition cards with track and organizer context
 *  B. Courses & Certifications — structured credential cards supporting certificate URLs,
 *     LinkedIn post links, and optional image/PDF certificate previews
 */

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Trophy,
  Award,
  ExternalLink,
  FileText,
  Eye,
  X,
} from 'lucide-react';
import {
  portfolioConfig,
  getSafeExternalUrl,
  getSafeMediaUrl,
} from '../config/portfolioConfig';
import type {
  CertificationItem,
  HackathonAchievement,
} from '../types/portfolio';

const hackathons: HackathonAchievement[] = portfolioConfig.hackathons;
const certifications: CertificationItem[] = portfolioConfig.certifications;

interface PreviewTarget {
  title: string;
  url: string;
  type: 'image' | 'pdf';
}

function inferPreviewType(url: string, explicitType?: 'image' | 'pdf'): 'image' | 'pdf' {
  if (explicitType) return explicitType;
  return url.toLowerCase().split('?')[0].endsWith('.pdf') ? 'pdf' : 'image';
}

export default function AchievementsSection() {
  const [previewTarget, setPreviewTarget] = useState<PreviewTarget | null>(null);

  useEffect(() => {
    if (!previewTarget) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPreviewTarget(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewTarget]);

  return (
    <section
      id="achievements"
      className="border-b border-slate-800/70 bg-[#070D19] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-teal-300">
            04. Recognition &amp; Learning
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Achievements &amp; Certifications
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            Hackathon participation, finalist recognition, and course certifications
            earned along my learning journey.
          </p>
        </div>

        {/* Subsection A: Hackathons & Achievements */}
        <div className="mt-12">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <h3 className="font-display text-lg font-semibold text-white">
              A. Hackathons &amp; Achievements
            </h3>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {hackathons.map((item, index) => {
              const certHref = getSafeExternalUrl(item.certificateUrl);
              const linkedinHref = getSafeExternalUrl(item.linkedinUrl);
              const previewSrc = getSafeMediaUrl(item.previewUrl);

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800/90 bg-gradient-to-b from-[#101C34] to-[#0B1324] p-6 transition-colors duration-150 hover:border-teal-400/40"
                >
                  {/* Subtle Top Gradient Accent Line */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-blue-500 to-teal-400"
                  />

                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/20 to-teal-400/20 text-teal-300">
                        <Trophy className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span
                        className={`font-mono text-xs font-semibold ${
                          item.recognition === 'Finalist'
                            ? 'text-teal-300'
                            : 'text-blue-300'
                        }`}
                      >
                        {item.recognition}
                      </span>
                    </div>

                    <h4 className="mt-4 font-display text-lg font-semibold leading-snug text-white">
                      {item.title}
                    </h4>

                    <div className="mt-3 space-y-1.5 text-sm text-slate-300">
                      {item.track && (
                        <p>
                          <span className="text-slate-400">Track: </span>
                          <span className="text-slate-200">{item.track}</span>
                        </p>
                      )}
                      <p className="text-slate-300">{item.organizer}</p>
                      {item.description && (
                        <p className="pt-1 text-sm leading-relaxed text-slate-400">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-4">
                    {certHref && (
                      <a
                        href={certHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-500 to-teal-400 px-3.5 py-2 text-xs font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-transform duration-150 hover:brightness-110"
                      >
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        View Certificate
                      </a>
                    )}

                    {linkedinHref && (
                      <a
                        href={linkedinHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/90 bg-[#070D19] px-3.5 py-2 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-teal-400/50 hover:text-teal-300"
                      >
                        View LinkedIn Post
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}

                    {previewSrc && (
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewTarget({
                            title: item.title,
                            url: previewSrc,
                            type: inferPreviewType(previewSrc, item.previewType),
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800/80 px-3.5 py-2 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 hover:bg-blue-500/20 hover:text-teal-300"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        Preview
                      </button>
                    )}

                    {!certHref && !linkedinHref && !previewSrc && (
                      <span className="text-xs text-slate-500">
                        Certificate &amp; post links pending
                      </span>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Subsection B: Courses & Certifications */}
        <div className="mt-14">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <h3 className="font-display text-lg font-semibold text-white">
              B. Courses &amp; Certifications
            </h3>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert, index) => {
              const certHref = getSafeExternalUrl(cert.certificateUrl);
              const linkedinHref = getSafeExternalUrl(cert.linkedinUrl);
              const previewSrc = getSafeMediaUrl(cert.previewUrl);

              return (
                <motion.article
                  key={cert.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0A1324] p-6 transition-colors duration-150 hover:border-blue-400/40"
                >
                  <div>
                    {/* Optional Image/PDF Preview Frame When Available */}
                    {previewSrc && (
                      <div className="mb-4 overflow-hidden rounded-xl border border-slate-800 bg-[#070D19]">
                        {inferPreviewType(previewSrc, cert.previewType) === 'image' ? (
                          <button
                            type="button"
                            onClick={() =>
                              setPreviewTarget({
                                title: cert.title,
                                url: previewSrc,
                                type: 'image',
                              })
                            }
                            className="block aspect-[4/3] w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                          >
                            <img
                              src={previewSrc}
                              alt={`Certificate preview for ${cert.title}`}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover transition-transform duration-200 hover:scale-[1.02]"
                            />
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              setPreviewTarget({
                                title: cert.title,
                                url: previewSrc,
                                type: 'pdf',
                              })
                            }
                            className="flex w-full items-center justify-between px-4 py-3 text-xs font-medium text-blue-300 hover:bg-slate-800/50"
                          >
                            <span className="flex items-center gap-2">
                              <FileText className="h-4 w-4" aria-hidden="true" />
                              PDF Certificate Ready
                            </span>
                            <span>Open Preview</span>
                          </button>
                        )}
                      </div>
                    )}

                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/10 text-blue-300">
                        <Award className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-xs text-blue-300">{cert.issuer}</p>
                        <h4 className="mt-1 font-display text-base font-semibold leading-snug text-white">
                          {cert.title}
                        </h4>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-4">
                    {certHref && (
                      <a
                        href={certHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-500 to-teal-400 px-3.5 py-2 text-xs font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-transform duration-150 hover:brightness-110"
                      >
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        View Certificate
                      </a>
                    )}

                    {linkedinHref && (
                      <a
                        href={linkedinHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/90 bg-[#070D19] px-3.5 py-2 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-teal-400/50 hover:text-teal-300"
                      >
                        View LinkedIn Post
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}

                    {previewSrc && (
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewTarget({
                            title: cert.title,
                            url: previewSrc,
                            type: inferPreviewType(previewSrc, cert.previewType),
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800/80 px-3.5 py-2 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 hover:bg-blue-500/20 hover:text-teal-300"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        Preview
                      </button>
                    )}

                    {!certHref && !linkedinHref && !previewSrc && (
                      <span className="text-xs text-slate-500">
                        Certificate link pending
                      </span>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Certificate Image / PDF Preview Modal */}
      {previewTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-preview-title"
          onClick={() => setPreviewTarget(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-700 bg-[#0D1628] p-5 shadow-2xl sm:p-6"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <h3
                id="certificate-preview-title"
                className="font-display text-lg font-semibold text-white"
              >
                {previewTarget.title}
              </h3>
              <button
                type="button"
                onClick={() => setPreviewTarget(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#070D19] text-slate-300 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5">
              {previewTarget.type === 'pdf' ? (
                <iframe
                  src={previewTarget.url}
                  title={`PDF preview for ${previewTarget.title}`}
                  className="h-[68vh] w-full rounded-xl border border-slate-800 bg-[#070D19]"
                />
              ) : (
                <img
                  src={previewTarget.url}
                  alt={`Certificate for ${previewTarget.title}`}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] w-full rounded-xl border border-slate-800 object-contain bg-[#070D19]"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
