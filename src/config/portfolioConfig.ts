/**
 * Editable Portfolio Configuration
 *
 * BEGINNER GUIDE:
 * Edit the values below to personalize your portfolio with your own
 * name, university, bio, skills, email address, and social links.
 * Every section on the website reads directly from this file.
 */

import type {
  CertificationItem,
  HackathonAchievement,
  SkillItem,
} from '../types/portfolio';

export const portfolioConfig = {
  // Shown in the top-left navigation bar (keep short, 1–3 words)
  brandMark: 'Nivedhitha N',

  // Hero / Home Section
  fullName: 'Nivedhitha N',
  role: 'Artificial Intelligence & Machine Learning Student',
  heroHeadline:
    'Exploring software development, Artificial Intelligence and Machine Learning.',
  heroIntro:
    "I'm a second-year B.E. Artificial Intelligence and Machine Learning student at Rajalakshmi Engineering College. I'm interested in programming, problem-solving and developing practical technical skills.",
  availabilityNote:
    'Interested in software development, AI/ML and collaborative learning opportunities.',
  heroImage: '/src/assets/images/hero_aiml_workspace_1797262254417.jpg',

  // About Me Section
  aboutTitle:
    'A passionate learner exploring technology, programming and Artificial Intelligence.',
  aboutParagraphs: [
    "I'm Nivedhitha N, a second-year B.E. Artificial Intelligence and Machine Learning student at Rajalakshmi Engineering College, Chennai.",
    'I enjoy learning programming, understanding algorithms and exploring how technology can solve real-world problems.',
    'My current learning interests include Python, Java, Data Structures and Algorithms, Artificial Intelligence and Data Science. I also enjoy participating in hackathons and improving my problem-solving abilities.',
  ],
  education: {
    degree: 'B.E. Artificial Intelligence and Machine Learning',
    institution: 'Rajalakshmi Engineering College',
    location: 'Chennai, India',
    academicStatus: 'Second Year (Completed 3rd Semester)',
    cgpa: '8.89/10',
    coursework: [
      'Programming in Java, Python and C',
      'Design and Analysis of Algorithms',
      'Artificial Intelligence',
      'Python for Data Science',
      'SQL and MySQL',
    ],
  },

  // Skills Section
  skills: [
    {
      id: 'java',
      name: 'Java',
      focus: 'Fundamentals',
      summary:
        'Practicing Object-Oriented Programming fundamentals including classes, objects, inheritance, and structured problem solving.',
      topics: ['OOP Fundamentals', 'Classes & Objects', 'Inheritance', 'Core Syntax'],
    },
    {
      id: 'python',
      name: 'Python',
      focus: 'Fundamentals · Learning',
      summary:
        'Building Python programming fundamentals alongside hands-on exercises from the NPTEL Python for Data Science course.',
      topics: ['Programming Basics', 'Data Structures', 'NPTEL Data Science', 'Problem Solving'],
    },
    {
      id: 'c',
      name: 'C',
      focus: 'Fundamentals',
      summary:
        'Developing core programming logic with structured control flow, arrays, functions, and introductory pointer concepts.',
      topics: ['Structured Logic', 'Functions & Arrays', 'Strings', 'Basic Pointers'],
    },
    {
      id: 'aiml',
      name: 'Artificial Intelligence & Machine Learning',
      focus: 'Academic Coursework',
      summary:
        'Exploring the academic foundations of Artificial Intelligence and Machine Learning through second-year engineering coursework.',
      topics: ['AI Foundations', 'Search & Reasoning', 'ML Concepts', 'Core Theory'],
    },
    {
      id: 'dsa',
      name: 'Data Structures and Algorithms',
      focus: 'Academic Coursework',
      summary:
        'Strengthening algorithmic thinking through Design and Analysis of Algorithms coursework and coding practice.',
      topics: ['Arrays & Lists', 'Stacks & Queues', 'Sorting & Searching', 'Algorithm Analysis'],
    },
    {
      id: 'sql',
      name: 'SQL and MySQL',
      focus: 'Basic Knowledge',
      summary:
        'Understanding relational database concepts, table relationships, and writing basic queries using SQL and MySQL.',
      topics: ['Relational Tables', 'Basic Queries', 'Filtering & Sorting', 'MySQL'],
    },
  ] satisfies SkillItem[],

  // Achievements & Certifications Section
  // Add direct certificate URLs (https://...) or local file paths (/certificates/file.pdf)
  // in certificateUrl / previewUrl whenever ready.
  // Saved LinkedIn references for future courses if you choose to add them later:
  //  - NPTEL Python for Data Science: https://lnkd.in/p/gVkpykN4
  //  - Organisation Behaviour: https://lnkd.in/p/gbtZuirk
  hackathons: [
    {
      id: 'phoenix-hacks',
      title: 'Phoenix Hacks 1.0',
      recognition: 'Finalist',
      track: 'Health & Well-Being',
      organizer: 'Phoenix Club, Rajalakshmi Engineering College.',
      linkedinUrl: 'https://lnkd.in/p/gnw5GMgn',
      certificateUrl: '',
      previewUrl: '',
    },
    {
      id: 'bharatiya-antariksh-2026',
      title: 'Bharatiya Antariksh Hackathon 2026',
      recognition: 'Participant',
      organizer: 'Presented by ISRO and powered by Hack2skill.',
      description: 'Participated and submitted an idea.',
      linkedinUrl: 'https://lnkd.in/p/gQQyrDES',
      certificateUrl: '',
      previewUrl: '',
    },
    {
      id: 'k-hacks-3',
      title: 'K! Hacks 3.0',
      recognition: 'Participant',
      organizer: 'Anna University, Chennai.',
      linkedinUrl: 'https://lnkd.in/p/gQQyrDES',
      certificateUrl: '', // Placeholder: add certificate URL when available
      previewUrl: '',
    },
  ] satisfies HackathonAchievement[],

  certifications: [
    {
      id: 'kaggle-python',
      title: 'Python – Kaggle',
      issuer: 'Kaggle',
      certificateUrl: '', // Placeholder: add direct Kaggle certificate URL or file path
      linkedinUrl: 'https://lnkd.in/p/gRMSdpG6',
      previewUrl: '',
    },
    {
      id: 'bharatiya-antariksh-cert',
      title: 'Bharatiya Antariksh Hackathon 2026 – Participation Certificate',
      issuer: 'ISRO · Hack2skill',
      certificateUrl: '', // Placeholder: add direct certificate URL or file path
      linkedinUrl: 'https://lnkd.in/p/gQQyrDES',
      previewUrl: '',
    },
    {
      id: 'k-hacks-3-cert',
      title: 'K! Hacks 3.0 – Participation Certificate',
      issuer: 'Anna University, Chennai',
      certificateUrl: '', // Placeholder: add direct certificate URL or file path
      linkedinUrl: 'https://lnkd.in/p/gQQyrDES',
      previewUrl: '',
    },
  ] satisfies CertificationItem[],

  // Contact & Social Links
  contactEmail: 'nivedhitha.n.678@gmail.com',
  location: 'Chengalpattu, Tamil Nadu, India',
  socialLinks: {
    github: 'https://github.com/nivedhithan678-blue',
    linkedin: 'https://www.linkedin.com/in/nivedhitha-n-656861389/',
  },
};

/**
 * Helper to verify external URLs only use safe http/https schemes.
 */
export function getSafeExternalUrl(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Helper to allow safe local asset paths (starting with '/') or http/https URLs
 * for certificate image/PDF previews.
 */
export function getSafeMediaUrl(url?: string): string | null {
  const trimmed = url?.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }
  return getSafeExternalUrl(trimmed);
}
