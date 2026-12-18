/**
 * Footer Component
 *
 * Quiet, minimal footer with editable copyright and section links.
 */

import { portfolioConfig } from '../config/portfolioConfig';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#060B15] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p>
          &copy; {currentYear} {portfolioConfig.fullName}. Built with Node.js, Express,
          MongoDB, and React.
        </p>

        <div className="flex items-center gap-6">
          <a href="#home" className="hover:text-teal-300 transition-colors">
            Home
          </a>
          <a href="#about" className="hover:text-teal-300 transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-teal-300 transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-teal-300 transition-colors">
            Coursework
          </a>
          <a href="#achievements" className="hover:text-teal-300 transition-colors">
            Achievements
          </a>
          <a href="#contact" className="hover:text-teal-300 transition-colors">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
