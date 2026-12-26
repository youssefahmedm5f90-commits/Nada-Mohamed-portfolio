import type { BookDetail, BookItem } from '../types/book'

/**
 * Everything written in the About notebook. Edit the words here; move the stickers
 * by changing x / y (in % of the page) or just drag them in the browser.
 */
export const PERSON = { name: 'Nada Mohamed', role: 'Junior Flutter & Android developer' }

export const BIO = {
  title: 'A little about me',
  paragraphs: [
    'Computer Science student with a strong passion for Mobile Application Development, particularly Android and Flutter. Highly motivated to continuously expand technical knowledge through learning new technologies, taking specialized courses, and working on projects that strengthen problem-solving and development skills.',
    'Actively seeking opportunities to gain practical experience through internships, training programs, and real-world projects. Passionate about continuous learning, self-development, and exploring new technologies while taking on challenges that contribute to both personal and professional growth.',
    'Career-focused on building a successful path in software development and contributing to innovative, impactful solutions. Always open to learning, networking, collaborating, and exploring opportunities that expand technical expertise and support long-term professional growth.',
  ],
  chips: ['Android', 'Flutter', 'Problem solving', 'Teamwork'],
} as const

export const GDG = {
  title: 'GDG On Campus CHI',
  text: 'I joined the chapter as a volunteer graphic designer, then grew into a content creator. Three seasons in, I have attended many events and helped organise more than three of them.',
  steps: ['Volunteer graphic designer', 'Content creator', '3 seasons', '3+ events organised'],
} as const

/** Verified on the GDG community platform. `role` is the part to double-check. */
export const EVENTS = [
  { name: 'DevFest Cairo 2025', date: '13 Dec 2025', where: 'City University of Cairo', role: 'attended', color: '#4285f4' },
  { name: 'Discover GDG: info session & community gathering', date: '5 Nov 2025', where: 'GDG On Campus CHI', role: '', color: '#ea4335' },
  { name: 'Gemini Can Debug Every Struggle', date: '28 Oct 2025', where: 'Hands-on Gemini workshop', role: '', color: '#fbbc04' },
  { name: 'Build with AI Challenge: Git & GitHub basics', date: 'Apr 19', where: 'GDG On Campus CHI', role: '', color: '#34a853' },
  { name: 'Build with AI: mobile development track', date: '5 May 2026', where: 'GDG On Campus CHI', role: 'attended', color: '#4285f4' },
] as const

export const DEPI = {
  title: 'Digital Egypt Pioneers',
  lines: [
    'Round 5 graduate of the Digital Egypt Pioneers Initiative (DEPI), cross-platform mobile app development with Flutter.',
    'Official certificate is on its way.',
    'Final team project: Teamna, a matching app for students who need teammates.',
  ],
} as const

const T = {
  blue: '#4285f4', red: '#ea4335', yellow: '#fbbc04', green: '#34a853',
  pink: '#c35aa6', purple: '#6a38e0', orange: '#ee9a14', teal: '#00a89c', navy: '#1f3a6e', ink: '#2b2b33', burgundy: '#7d1c30',
}

export const ITEMS: readonly BookItem[] = [
  // 0-1: the two pictures from the painting
  { id: 'portrait', page: 0, kind: 'photo', src: '/assets/about/portrait.webp', alt: 'Portrait', frame: 'round', x: 50, y: 48, w: 70, rot: -2 },
  { id: 'semi-senior', page: 1, kind: 'cutout', src: '/assets/about/sticker-semi-senior.webp', alt: 'Semi senior, loading 75%', x: 50, y: 40, w: 58, rot: 3 },
  // 2-3: bio
  { id: 's-android', page: 2, kind: 'sticker', label: 'Android + Flutter', tone: T.blue, shape: 'pill', x: 74, y: 90, w: 44, rot: -5 },
  { id: 's-open', page: 3, kind: 'sticker', label: 'Open to internships', sub: 'training & real projects', tone: T.orange, shape: 'tag', x: 70, y: 88, w: 50, rot: 4 },
  // 4-5: GDG
  { id: 'me-lanyard', page: 4, kind: 'photo', src: '/assets/about/me-lanyard.webp', alt: 'Me at a GDG event', frame: 'polaroid', x: 70, y: 66, w: 42, rot: 4, detail: 'me-lanyard' },
  { id: 's-designer', page: 4, kind: 'sticker', label: 'Graphic designer', tone: T.pink, shape: 'pill', x: 30, y: 74, w: 40, rot: -4 },
  { id: 's-creator', page: 4, kind: 'sticker', label: 'Content creator', tone: T.purple, shape: 'pill', x: 34, y: 86, w: 40, rot: 3 },
  { id: 's-seasons', page: 4, kind: 'sticker', label: '3', sub: 'seasons', tone: T.red, shape: 'round', x: 14, y: 62, w: 20, rot: -8 },
  { id: 's-motto', page: 5, kind: 'sticker', label: 'Innovate • Code • Connect', tone: T.green, shape: 'pill', x: 50, y: 91, w: 70, rot: -2 },
  // 6-7: album
  { id: 'devfest-team', page: 6, kind: 'photo', src: '/assets/about/devfest-team.webp', alt: 'DevFest 2025 team', frame: 'polaroid', x: 50, y: 41, w: 72, rot: -2, detail: 'devfest-team' },
  { id: 'devfest-me', page: 6, kind: 'photo', src: '/assets/about/devfest-me.webp', alt: 'Me at DevFest 2025', frame: 'polaroid', x: 29, y: 79, w: 36, rot: 4, detail: 'devfest-me' },
  { id: 'gdg-frame', page: 6, kind: 'photo', src: '/assets/about/gdg-frame.webp', alt: 'GDG photo frame', frame: 'polaroid', x: 71, y: 79, w: 36, rot: -4, detail: 'gdg-frame' },
  { id: 'gemini-wide', page: 7, kind: 'photo', src: '/assets/about/gemini-wide.webp', alt: 'Gemini event group', frame: 'polaroid', x: 80, y: 83, w: 30, rot: 3, detail: 'gemini' },
  { id: 'gemini-close', page: 7, kind: 'photo', src: '/assets/about/gemini-close.webp', alt: 'Gemini event team', frame: 'polaroid', x: 20, y: 82, w: 30, rot: -3, detail: 'gemini' },
  { id: 'team-room', page: 7, kind: 'photo', src: '/assets/about/team-room.webp', alt: 'Team photo', frame: 'polaroid', x: 50, y: 80, w: 30, rot: 2, detail: 'team-room' },
  { id: 'team-outside', page: 7, kind: 'photo', src: '/assets/about/team-outside.webp', alt: 'Team outside', frame: 'polaroid', x: 50, y: 38, w: 80, rot: -2, detail: 'team-outside' },
  // 8-9: DEPI + certificates
  { id: 's-depi', page: 8, kind: 'sticker', label: 'DEPI • Round 5', tone: T.purple, shape: 'pill', x: 50, y: 66, w: 58, rot: -3 },
  { id: 's-grad', page: 8, kind: 'sticker', label: 'Graduate', sub: 'cert coming', tone: T.red, shape: 'round', x: 78, y: 82, w: 26, rot: 7 },
  { id: 's-flutter-depi', page: 8, kind: 'sticker', label: 'Flutter + Firebase', tone: T.blue, shape: 'tag', x: 30, y: 84, w: 44, rot: -5 },
  { id: 'cert-gdg', page: 9, kind: 'cert', src: '/assets/about/cert-gdg.webp', alt: 'GDG certificate of completion', x: 50, y: 36, w: 78, rot: -2, detail: 'cert-gdg' },
  { id: 'cert-cpp', page: 9, kind: 'cert', src: '/assets/about/cert-cpp.webp', alt: 'C++ course certificate', x: 50, y: 67, w: 74, rot: 2, detail: 'cert-cpp' },
  { id: 's-depi-cert', page: 9, kind: 'sticker', label: 'DEPI certificate', sub: 'coming soon', tone: '#b9a98a', shape: 'tag', dashed: true, x: 28, y: 89, w: 40, rot: -4 },
  { id: 's-bwai', page: 9, kind: 'sticker', label: 'Build with AI', sub: 'attendee 2026', tone: T.green, shape: 'pill', x: 72, y: 89, w: 40, rot: 4 },
  // 10: tech
  { id: 'k-flutter', page: 10, kind: 'sticker', label: 'Flutter', sub: 'cross-platform apps', tone: T.blue, shape: 'pill', x: 30, y: 24, w: 42, rot: -4 },
  { id: 'k-dart', page: 10, kind: 'sticker', label: 'Dart', tone: T.teal, shape: 'round', x: 74, y: 24, w: 24, rot: 6 },
  { id: 'k-firebase', page: 10, kind: 'sticker', label: 'Firebase', sub: 'auth & Firestore', tone: T.orange, shape: 'tag', x: 30, y: 40, w: 42, rot: 3 },
  { id: 'k-git', page: 10, kind: 'sticker', label: 'Git & GitHub', tone: T.ink, shape: 'pill', x: 72, y: 42, w: 40, rot: -3 },
  { id: 'k-state', page: 10, kind: 'sticker', label: 'State management', tone: T.purple, shape: 'pill', x: 34, y: 57, w: 50, rot: 2 },
  { id: 'k-android', page: 10, kind: 'sticker', label: 'Android', sub: 'development', tone: '#3ddc84', shape: 'round', x: 76, y: 60, w: 28, rot: -7 },
  { id: 'k-cpp', page: 10, kind: 'sticker', label: 'C++ & OOP', tone: T.navy, shape: 'tag', x: 30, y: 74, w: 38, rot: -3 },
  { id: 'k-ui', page: 10, kind: 'sticker', label: 'UI design', sub: 'Material 3', tone: T.pink, shape: 'pill', x: 70, y: 78, w: 38, rot: 4 },
  // 11: people & creative
  { id: 'p-graphic', page: 11, kind: 'sticker', label: 'Graphic design', sub: 'Canva • Illustrator • Photoshop', tone: T.pink, shape: 'tag', x: 42, y: 24, w: 62, rot: -3 },
  { id: 'p-content', page: 11, kind: 'sticker', label: 'Content creation', tone: T.orange, shape: 'pill', x: 68, y: 38, w: 46, rot: 4 },
  { id: 'p-lead', page: 11, kind: 'sticker', label: 'Leadership', tone: T.purple, shape: 'pill', x: 30, y: 44, w: 36, rot: -4 },
  { id: 'p-team', page: 11, kind: 'sticker', label: 'Teamwork', tone: T.blue, shape: 'round', x: 78, y: 56, w: 24, rot: 8 },
  { id: 'p-events', page: 11, kind: 'sticker', label: 'Event marketing', tone: T.red, shape: 'pill', x: 36, y: 58, w: 46, rot: 2 },
  { id: 'p-manage', page: 11, kind: 'sticker', label: 'Team management', tone: T.teal, shape: 'tag', x: 58, y: 72, w: 48, rot: -3 },
]

const DEVFEST = ['GDG Cairo • Sat 13 Dec 2025', 'City University of Cairo (CUC), Badr']
const DEVFEST_TEXT =
  'A community-run developer conference with speaker sessions, all-day hackathons and codelabs. Theme: building safe, secure and scalable solutions with AI and cloud.'
const GEMINI = ['28 Oct 2025', 'Hosted by GDG On Campus Arab Open University, El-Shorouk']

export const DETAILS: Record<string, BookDetail> = {
  'cert-gdg': {
    kicker: 'Certificate of completion',
    title: 'Graphic & Content Team member',
    meta: ['Google Developer Groups On Campus CHI', '2025–2026 academic year', 'Signed by Eman Mekkawy (Organizer Lead) and Mahmoud Elnagar (GDG On Campus Egypt Facilitator)'],
    text: 'Awarded in recognition of dedication, active contribution and valuable efforts as a member of the Graphic & Content Team.',
    image: '/assets/about/cert-gdg.webp',
  },
  'cert-cpp': {
    kicker: 'Certificate of completion',
    title: 'C++ Programming Course',
    meta: ['Organized by Google Developer Groups On Campus CHI', 'Signed by Eman Mekkawy, Mahmoud Elnagar and Mohammed Sayed Kamel (Course Instructor)'],
    text: 'Awarded for dedication, active participation and successful completion of the program.',
    image: '/assets/about/cert-cpp.webp',
  },
  'devfest-team': { kicker: 'DevFest Cairo 2025', title: 'With the volunteers team', meta: DEVFEST, text: DEVFEST_TEXT, image: '/assets/about/devfest-team.webp' },
  'devfest-me': { kicker: 'DevFest Cairo 2025', title: 'Me at DevFest', meta: DEVFEST, text: DEVFEST_TEXT, image: '/assets/about/devfest-me.webp' },
  'gdg-frame': { kicker: 'DevFest moments', title: "Today's moments are tomorrow's memories", meta: ['GDG Cairo photo frame'], text: 'Me and a friend at the photo corner.', image: '/assets/about/gdg-frame.webp' },
  gemini: {
    kicker: 'GDG event',
    title: 'Gemini Can Debug Every Struggle',
    meta: GEMINI,
    text: 'A hands-on workshop on using Gemini to find and fix bugs, with practical exercises and demos for beginners and experienced developers.',
    image: '/assets/about/gemini-wide.webp',
  },
  'team-room': { kicker: 'GDG community', title: 'Team moment', meta: [], text: 'Good people, good memories.', image: '/assets/about/team-room.webp' },
  'team-outside': { kicker: 'Community', title: 'Team moment', meta: [], text: 'Good people, good memories.', image: '/assets/about/team-outside.webp' },
  'me-lanyard': { kicker: 'GDG On Campus CHI', title: 'Volunteering with the chapter', meta: ['Graphic designer, then content creator', '3 seasons'], text: 'Designing and creating content for the chapter and its events.', image: '/assets/about/me-lanyard.webp' },
}
