/**
 * Home / Hero Section Component
 *
 * Displays the student's name placeholder, AI & ML role, introduction,
 * primary call-to-action buttons, and a matching-height visual showcase.
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Cpu } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

const FOCUS_HIGHLIGHTS = [
  {
    label: 'Core Discipline',
    value: 'Artificial Intelligence & Machine Learning',
  },
  {
    label: 'Programming Languages',
    value: 'Java · Python · C',
  },
  {
    label: 'CS Foundations',
    value: 'OOP · Data Structures & Algorithms',
  },
  {
    label: 'Database Basics',
    value: 'SQL · MySQL',
  },
];

const CURRENTLY_EXPLORING = [
  'Artificial Intelligence',
  'Machine Learning',
  'Software Development',
  'Web Technologies',
];

export default function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-800/70 bg-[#070D19] pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Subtle Blue & Mint Radial Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-1/6 h-80 w-80 rounded-full bg-teal-400/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Introduction & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-sm font-medium tracking-wide text-teal-300">
              {portfolioConfig.role}
            </p>

            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-teal-300 bg-clip-text text-transparent">
                {portfolioConfig.fullName}
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-lg font-medium leading-snug text-slate-200 sm:text-xl">
              {portfolioConfig.heroHeadline}
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-400">
              {portfolioConfig.heroIntro}
            </p>

            <p className="mt-4 text-xs font-medium text-slate-400">
              {portfolioConfig.availabilityNote}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#achievements"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-teal-400 px-6 py-3 text-sm font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-transform duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
              >
                Explore Achievements
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#about"
                className="inline-flex items-center justify-center rounded-lg border border-slate-700 bg-[#0D1628] px-6 py-3 text-sm font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-teal-400/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
              >
                About Me
              </a>
            </div>
          </motion.div>

          {/* Right Column: Matching-Height Engineering Showcase + Floating Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:col-span-5"
          >
            <div className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0D1628]">
              <div className="relative h-64 w-full sm:h-full sm:min-h-[340px]">
                {!imageError ? (
                  <img
                    src={portfolioConfig.heroImage}
                    alt="Dark navy AI and Machine Learning engineering workstation visualization"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[256px] flex-col items-center justify-center bg-gradient-to-br from-[#0D1628] via-[#10203A] to-[#0A252C] p-8 text-center">
                    <Cpu className="h-10 w-10 text-teal-300" aria-hidden="true" />
                    <p className="mt-3 font-display text-base font-semibold text-white">
                      AI &amp; Machine Learning Portfolio
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Java · Python · C · SQL
                    </p>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070D19]/90 via-[#070D19]/25 to-transparent"
                />
              </div>

              {/* Floating Academic & Exploration Card (stacked cleanly on mobile, floating inset on sm+) */}
              <div className="border-t border-slate-800/90 bg-[#0A1324]/95 p-4 backdrop-blur-md sm:absolute sm:inset-x-4 sm:bottom-4 sm:rounded-xl sm:border sm:border-slate-700/70 sm:shadow-xl">
                <div className="flex items-center justify-between gap-4 border-b border-slate-800/80 pb-2.5">
                  <p className="font-display text-xs font-semibold tracking-wide text-teal-300">
                    Currently Exploring
                  </p>
                  <p className="font-mono text-xs text-blue-300 tabular-nums">
                    CGPA: <span className="font-semibold text-white">8.89/10</span>
                  </p>
                </div>

                <ul className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-slate-200">
                  {CURRENTLY_EXPLORING.map((topic) => (
                    <li key={topic} className="flex items-baseline gap-1.5">
                      <span className="text-teal-400" aria-hidden="true">
                        —
                      </span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 flex items-center justify-between border-t border-slate-800/80 pt-2.5 text-xs">
                  <span className="text-slate-400">Academic Year</span>
                  <span className="font-medium text-slate-100">Second Year</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Technical Overview Strip Below Split */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-slate-800/80 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {FOCUS_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-xs font-medium text-blue-300">{item.label}</p>
              <p className="font-display text-sm font-semibold leading-snug text-slate-100">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
