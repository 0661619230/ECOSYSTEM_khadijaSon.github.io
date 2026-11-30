export interface BlogCategory {
  slug: string;
  title: string;
  description: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  summary: string;
  category: string;
  publishedAt: string;
  readMinutes: number;
  tags: string[];
  coverImage?: string;
  coverAlt?: string;
  sections: Array<{ heading: string; paragraphs: string[] }>;
}

export const SITE = {
  name: 'Curiosity Lab',
  eyebrow: 'ASK, TEST, NOTICE',
  heroTitle: 'What if we tested that?',
  introduction: 'Simple experiments and puzzle-like questions for exploring how the world works.',
  ecosystemUrl: 'https://github.com/simoouahbiGHALINOA/HYPERSCALE-ecosystem',
};

export const CATEGORIES: BlogCategory[] = [
  { slug: 'curious-experiments', title: 'Curious experiments', description: 'Safe, low-cost ways to turn a question into something you can observe and compare.' },
];

export const ARTICLES: BlogArticle[] = [
  {
    slug: 'turn-a-curious-question-into-a-fair-test',
    title: 'Turn a curious question into a fair test',
    summary: 'A clear way to investigate a small question while changing one thing at a time and keeping observations honest.',
    category: 'curious-experiments',
    publishedAt: '2026-11-30',
    readMinutes: 4,
    tags: ['experiments', 'observation', 'learning'],
    sections: [
      {
        heading: 'Ask a question you can observe',
        paragraphs: [
          'A useful experiment begins with a question that can be answered by watching or measuring something. “Which paper airplane flies farther?” is easier to test than “Which airplane is best?” because distance gives you something concrete to compare.',
          'Choose materials that are safe and ordinary, and ask an adult to help if a test involves tools, heat, water, or anything unfamiliar. Curiosity works best when the setup is comfortable and controlled.',
        ],
      },
      {
        heading: 'Change one thing at a time',
        paragraphs: [
          'Decide what you will change and what you will keep the same. If you are comparing folds, use the same paper, starting line, and throwing method. If several things change together, you will not know which one affected the result.',
          'Try more than once. A single result can be affected by a small accident or a surprising gust of air. Repeating the test helps you notice whether a pattern appears.',
        ],
      },
      {
        heading: 'Write down what happened',
        paragraphs: [
          'Record the result even when it does not match your guess. An observation is not a mistake; it is information that helps improve the next question. A simple table or sketch can make the comparison easy to see.',
          'Finish by naming one thing you learned and one thing you would test next. Good experiments often make better questions, and that is a successful result.',
        ],
      },
    ],
  },
];
