/**
 * Skills Section Component
 *
 * Displays an honest overview of foundational languages, academic coursework,
 * and database basics: Java, Python, C, AI & ML, Data Structures & Algorithms,
 * and SQL / MySQL.
 */

import { motion } from 'motion/react';
import {
  Code2,
  Terminal,
  Cpu,
  BrainCircuit,
  GitBranch,
  Database,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { portfolioConfig } from '../config/portfolioConfig';

const SKILL_ICONS: Record<string, ReactNode> = {
  java: <Code2 className="h-5 w-5" aria-hidden="true" />,
  python: <Terminal className="h-5 w-5" aria-hidden="true" />,
  c: <Cpu className="h-5 w-5" aria-hidden="true" />,
  aiml: <BrainCircuit className="h-5 w-5" aria-hidden="true" />,
  dsa: <GitBranch className="h-5 w-5" aria-hidden="true" />,
  sql: <Database className="h-5 w-5" aria-hidden="true" />,
};

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-slate-800/70 bg-[#070D19] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-teal-300">
            02. Technical Skills
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Core programming fundamentals and academic coursework.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            An honest summary of the programming languages, computer science
            subjects, and database basics I am currently studying and practicing.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioConfig.skills.map((skill, index) => (
            <motion.article
              key={skill.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.35,
                delay: index * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0D1628] p-6 transition-colors duration-150 hover:border-blue-400/40 hover:bg-[#101C33]"
            >
              <div>
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/20 to-teal-400/20 text-teal-300">
                    {SKILL_ICONS[skill.id] ?? (
                      <Code2 className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-medium text-blue-300">
                      {skill.focus}
                    </p>
                    <h3 className="mt-0.5 font-display text-lg font-semibold leading-snug text-white">
                      {skill.name}
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {skill.summary}
                </p>
              </div>

              <div className="mt-5 border-t border-slate-800/80 pt-3.5 text-xs text-slate-400">
                {skill.topics.join(' · ')}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
