/**
 * Coursework & GitHub Practice Repositories (Seed Data)
 *
 * Stores Nivedhitha N's four genuine coursework categories for MongoDB seeding:
 *  1. Python & Data Science – NPTEL Practice
 *  2. Design and Analysis of Algorithms
 *  3. Competitive Programming
 *  4. Artificial Intelligence – Academic Coursework
 */

export interface RepositoryLink {
  name: string;
  url: string;
}

export interface StarterProject {
  title: string;
  slug: string;
  category:
    | 'Python & Data Science'
    | 'Algorithms & Problem Solving'
    | 'Programming Practice'
    | 'Artificial Intelligence';
  summary: string;
  description: string;
  techStack: string[];
  highlights: string[];
  repositories: RepositoryLink[];
  imageUrl: string;
  githubUrl: string;
  liveUrl: string;
  year: string;
  featured: boolean;
  order: number;
}

export const STARTER_PROJECTS: StarterProject[] = [
  {
    title: 'Python & Data Science – NPTEL Practice',
    slug: 'python-data-science-nptel-practice',
    category: 'Python & Data Science',
    summary:
      'Python programming exercises and practice code prepared while studying the NPTEL Python for Data Science course.',
    description:
      'Python programming exercises and practice code prepared while studying the NPTEL Python for Data Science course. Focused on strengthening Python syntax, data handling basics, and structured academic practice.',
    techStack: ['Python', 'NPTEL Coursework'],
    highlights: [
      'Python programming exercises prepared while studying the NPTEL Python for Data Science course.',
      'GitHub Repository: Python_datascience',
    ],
    repositories: [
      {
        name: 'Python_datascience',
        url: 'https://github.com/nivedhithan678-blue/Python_datascience',
      },
    ],
    imageUrl: '/src/assets/images/project_predictive_analytics_1797262257045.jpg',
    githubUrl: 'https://github.com/nivedhithan678-blue/Python_datascience',
    liveUrl: '',
    year: '2026',
    featured: true,
    order: 1,
  },
  {
    title: 'Design and Analysis of Algorithms',
    slug: 'design-and-analysis-of-algorithms',
    category: 'Algorithms & Problem Solving',
    summary:
      'Implementation and practice of algorithmic techniques including Greedy Method, Divide and Conquer, Dynamic Programming and algorithm complexity analysis.',
    description:
      'Implementation and practice of algorithmic techniques including Greedy Method, Divide and Conquer, Dynamic Programming and algorithm complexity analysis completed during Design and Analysis of Algorithms coursework.',
    techStack: ['Algorithms', 'Complexity Analysis', 'Problem Solving'],
    highlights: [
      'Finding_The_Complexity_Of_Algorithm — Algorithm time and complexity analysis exercises.',
      'Greedy_Method — Practice implementations using greedy problem-solving strategies.',
      'Divide_and_Conquer — Recursive decomposition and divide-and-conquer implementations.',
      'Dynamic-programming — Dynamic programming problem practice and solutions.',
    ],
    repositories: [
      {
        name: 'Finding_The_Complexity_Of_Algorithm',
        url: 'https://github.com/nivedhithan678-blue/Finding_The_Complexity_Of_Algorithm',
      },
      {
        name: 'Greedy_Method',
        url: 'https://github.com/nivedhithan678-blue/Greedy_Method',
      },
      {
        name: 'Divide_and_Conquer',
        url: 'https://github.com/nivedhithan678-blue/Divide_and_Conquer',
      },
      {
        name: 'Dynamic-programming',
        url: 'https://github.com/nivedhithan678-blue/Dynamic-programming',
      },
    ],
    imageUrl: '/src/assets/images/coursework_algorithms_graph_1797519788121.jpg',
    githubUrl: 'https://github.com/nivedhithan678-blue/Finding_The_Complexity_Of_Algorithm',
    liveUrl: '',
    year: '2026',
    featured: true,
    order: 2,
  },
  {
    title: 'Competitive Programming',
    slug: 'competitive-programming',
    category: 'Programming Practice',
    summary:
      'Programming practice and problem-solving exercises completed as part of my academic learning.',
    description:
      'Programming practice and problem-solving exercises completed as part of my academic learning, focused on logical reasoning and step-by-step coding practice.',
    techStack: ['Problem Solving', 'Academic Practice'],
    highlights: [
      'Programming practice and problem-solving exercises completed as part of academic learning.',
      'GitHub Repository: Competitive-Programming',
    ],
    repositories: [
      {
        name: 'Competitive-Programming',
        url: 'https://github.com/nivedhithan678-blue/Competitive-Programming',
      },
    ],
    imageUrl: '/src/assets/images/project_vision_classifier_1797262256478.jpg',
    githubUrl: 'https://github.com/nivedhithan678-blue/Competitive-Programming',
    liveUrl: '',
    year: '2026',
    featured: false,
    order: 3,
  },
  {
    title: 'Artificial Intelligence – Academic Coursework',
    slug: 'artificial-intelligence-academic-coursework',
    category: 'Artificial Intelligence',
    summary:
      'Academic assignments and practical exercises exploring fundamental concepts of Artificial Intelligence.',
    description:
      'Academic assignments and practical exercises exploring fundamental concepts of Artificial Intelligence, including coursework materials and AI lab exercises.',
    techStack: ['Artificial Intelligence', 'Academic Lab Assignments'],
    highlights: [
      'Principles_Of_Artificial_Intelligence — Academic exercises covering foundational AI principles.',
      'AI23231-Principles-of-AI-Lab — Practical lab assignments for the Principles of Artificial Intelligence course.',
    ],
    repositories: [
      {
        name: 'Principles_Of_Artificial_Intelligence',
        url: 'https://github.com/nivedhithan678-blue/Principles_Of_Artificial_Inteliigence',
      },
      {
        name: 'AI23231-Principles-of-AI-Lab',
        url: 'https://github.com/nivedhithan678-blue/AI23231-Principles-of-AI-Lab',
      },
    ],
    imageUrl: '/src/assets/images/project_nlp_assistant_1797262255253.jpg',
    githubUrl:
      'https://github.com/nivedhithan678-blue/Principles_Of_Artificial_Inteliigence',
    liveUrl: '',
    year: '2026',
    featured: true,
    order: 4,
  },
];
