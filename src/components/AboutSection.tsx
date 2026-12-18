/**
 * About Me Section Component
 *
 * Presents the student's personal introduction alongside her
 * education details, academic status, CGPA, and relevant learning areas.
 */

import { motion } from 'motion/react';
import { GraduationCap, BookOpen } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

export default function AboutSection() {
  const { education } = portfolioConfig;

  return (
    <section
      id="about"
      className="border-b border-slate-800/70 bg-[#08101F] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium text-teal-300">01. About Me</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {portfolioConfig.aboutTitle}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Side: Student Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5 lg:col-span-7"
          >
            {portfolioConfig.aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-slate-300"
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* Right Side: Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-slate-800/90 bg-[#0D1628] p-6 sm:p-7 lg:col-span-5"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-blue-300">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">Education</p>
                <h3 className="mt-0.5 font-display text-base font-semibold text-white">
                  {education.degree}
                </h3>
              </div>
            </div>

            <div className="mt-5 space-y-3 border-t border-slate-800/80 pt-4 text-sm">
              <div>
                <p className="font-medium text-slate-100">{education.institution}</p>
                <p className="mt-0.5 text-xs text-slate-400">{education.location}</p>
              </div>

              <div className="grid grid-cols-1 gap-3 border-t border-slate-800/70 pt-3 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-slate-400">Academic Status</p>
                  <p className="mt-0.5 text-xs font-medium text-slate-200">
                    {education.academicStatus}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">CGPA</p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-teal-300 tabular-nums">
                    {education.cgpa}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-800/80 pt-4">
              <div className="flex items-center gap-2 text-xs font-medium text-teal-300">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Relevant Learning Areas</span>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {education.coursework.map((course) => (
                  <li key={course} className="flex items-baseline gap-2.5">
                    <span className="text-teal-400" aria-hidden="true">
                      —
                    </span>
                    <span>{course}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
