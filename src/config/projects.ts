import type { Project } from '../types/projects'

/**
 * The six apps. Everything on the Projects page comes from this list.
 * NOTE: the `stack` chips beyond Flutter/Dart are educated guesses from the screenshots — edit them freely.
 * To add a project: drop a screenshot in public/assets/projects/ and add one object here.
 */
export const PROJECTS: readonly Project[] = [
  {
    id: 'betaqty',
    name: 'Betaqty',
    kind: 'Mini app',
    note: 'my digital business card',
    description:
      'A clean digital business card: profile photo, name, role, and phone and email rows, all on one colourful screen.',
    stack: ['Flutter', 'Dart', 'Material Design', 'Custom Widgets'],
    image: '/assets/projects/betaqty.webp',
    accent: '#c35aa6',
  },
  {
    id: 'profile',
    name: 'Profile',
    kind: 'Single screen',
    note: 'pixel-perfect UI practice',
    description:
      'A polished profile page with avatar, role, location, age, an edit button and an About Me section, built to match the design closely.',
    stack: ['Flutter', 'Dart', 'Material 3', 'Layout Widgets'],
    image: '/assets/projects/profile.webp',
    accent: '#0a78d6',
  },
  {
    id: 'mango-store',
    name: 'Mango Store',
    kind: 'Single screen',
    note: 'fresh from the store',
    description:
      'A grocery product page: big product photo, quantity stepper, favourite heart, price, and Nutrition and Review rows.',
    stack: ['Flutter', 'Dart', 'State (setState)', 'Custom Widgets'],
    image: '/assets/projects/mango-store.webp',
    accent: '#ee9a14',
  },
  {
    id: 'bmi',
    name: 'BMI Calculator',
    kind: 'Full app',
    note: 'know your numbers',
    description:
      'Pick gender, slide your height, set weight and age, then get your BMI result. A dark, thumb-friendly interface.',
    stack: ['Flutter', 'Dart', 'State (setState)', 'Navigation', 'Dark UI'],
    image: '/assets/projects/bmi.webp',
    accent: '#e8195a',
  },
  {
    id: 'taskaty',
    name: 'Taskaty',
    kind: 'Full app',
    note: 'plan the day, tick it off',
    description:
      'A daily task planner. Choose a day on the date strip, add tasks, filter by All, In progress or Completed, and watch the progress ring fill. Light and dark themes.',
    stack: ['Flutter', 'Dart', 'Local Storage', 'State Management', 'Light / Dark Theme'],
    image: '/assets/projects/taskaty.webp',
    accent: '#6a38e0',
  },
  {
    id: 'teamna',
    name: 'Teamna',
    kind: 'Team project',
    note: 'my final team project',
    description:
      'Students register their project ideas and, when a team needs a back-end developer or a database engineer, the app matches and notifies the right person with a match score.',
    context: 'Final project, Digital Egypt Pioneers Initiative (DEPI)',
    stack: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore', 'State Management', 'Notifications'],
    image: '/assets/projects/teamna.webp',
    accent: '#5b3aa8',
  },
]
