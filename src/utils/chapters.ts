export type ChapterId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'achievements'
  | 'contact';

export interface ChapterMeta {
  id: ChapterId;
  number: string;
  navLabel: string;
  chapterTitle: string;
  subtitle: string;
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'home',
    number: '01',
    navLabel: 'Home',
    chapterTitle: 'Introduction',
    subtitle: "Today's lesson: Building the future.",
  },
  {
    id: 'about',
    number: '02',
    navLabel: 'About',
    chapterTitle: 'Meet the Developer',
    subtitle: 'Background, curiosity, & academic roots',
  },
  {
    id: 'skills',
    number: '03',
    navLabel: 'Skills',
    chapterTitle: 'The Engineering Toolkit',
    subtitle: 'Interactive knowledge map',
  },
  {
    id: 'projects',
    number: '04',
    navLabel: 'Projects',
    chapterTitle: 'The Project Laboratory',
    subtitle: 'Experiments in software & AI',
  },
  {
    id: 'experience',
    number: '05',
    navLabel: 'Experience',
    chapterTitle: 'Lessons from the Industry',
    subtitle: 'Chronological engineering timeline',
  },
  {
    id: 'achievements',
    number: '06',
    navLabel: 'Achievements',
    chapterTitle: 'The Report Card',
    subtitle: 'Verified milestones & honors',
  },
  {
    id: 'contact',
    number: '07',
    navLabel: 'Contact',
    chapterTitle: 'Class Dismissed? Not Yet.',
    subtitle: "Let's build something meaningful",
  },
];

export function parseChapterFromHash(hash: string): ChapterId {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  const match = CHAPTERS.find((c) => c.id === cleaned);
  return match ? match.id : 'home';
}
