export type Person = {
  key: string;
  name: string;
  role: string;
  line: string;
  seed: string;
  place?: string;
};

export const PEOPLE: Record<string, Person> = {
  ada: { key: 'ada', name: 'Ada Mensah', role: 'Founder', line: 'Northlight Studio · furniture from reclaimed oak', seed: 'ada-mensah', place: 'Bristol' },
  kwame: { key: 'kwame', name: 'Kwame Osei', role: 'Freelancer', line: 'Brand designer · food and furniture', seed: 'kwame-osei', place: 'London' },
  priya: { key: 'priya', name: 'Priya Raman', role: 'Job seeker', line: 'Ops and finance · looking for a small team', seed: 'priya-raman', place: 'Manchester' },
  tom: { key: 'tom', name: 'Tom Iverson', role: 'Founder', line: 'Iverson Joinery · six benches, one workshop', seed: 'tom-iverson', place: 'Leeds' },
  sofia: { key: 'sofia', name: 'Sofia Marchetti', role: 'Freelancer', line: 'Copywriter · plain words for good businesses', seed: 'sofia-marchetti', place: 'Brighton' },
  noor: { key: 'noor', name: 'Noor Haddad', role: 'Founder', line: 'Haddad Ceramics · small batches, slow firing', seed: 'noor-haddad', place: 'Brighton' },
  jules: { key: 'jules', name: 'Jules Whitaker', role: 'Job seeker', line: 'Front of house · wants four days, not five', seed: 'jules-whitaker', place: 'Leeds' },
  ellis: { key: 'ellis', name: 'Ellis Byrne', role: 'Freelancer', line: 'Photographer · workshops and real people', seed: 'ellis-byrne', place: 'Glasgow' },
};

export type Post = {
  key: string;
  type: 'Ask' | 'Offer' | 'Hiring' | 'Launch' | 'Win' | 'Update';
  who: keyof typeof PEOPLE;
  when: string;
  text: string;
  likes: number;
  replies: number;
};

export const POSTS: Post[] = [
  {
    key: 'ask',
    type: 'Ask',
    who: 'priya',
    when: '4m',
    text: 'Does anyone know a good accountant for a tiny Ltd? South Manchester, ideally someone who answers email.',
    likes: 6,
    replies: 14,
  },
  {
    key: 'offer',
    type: 'Offer',
    who: 'kwame',
    when: '18m',
    text: "I've got room for one brand project in January. Ten years in, mostly food and furniture. Portfolio in the comments.",
    likes: 23,
    replies: 5,
  },
  {
    key: 'hiring',
    type: 'Hiring',
    who: 'ada',
    when: '1h',
    text: "We're after a studio manager. £38–52k, Bristol, four days on site. Come and build things with us.",
    likes: 31,
    replies: 9,
  },
  {
    key: 'launch',
    type: 'Launch',
    who: 'noor',
    when: '2h',
    text: 'The new kiln is in. First firing this week — forty mugs, all slightly different. Shop opens Friday.',
    likes: 47,
    replies: 12,
  },
  {
    key: 'win',
    type: 'Win',
    who: 'tom',
    when: '3h',
    text: 'Twelve years of quoting jobs on paper. Today the last invoice went out and the books are closed for the year.',
    likes: 68,
    replies: 21,
  },
];

export type Job = {
  key: string;
  role: string;
  company: string;
  place: string;
  min: number;
  max: number;
  type: string;
  who: keyof typeof PEOPLE;
};

export const JOBS: Job[] = [
  { key: 'studio', role: 'Studio Manager', company: 'Northlight Studio', place: 'Bristol', min: 38000, max: 52000, type: 'Full-time', who: 'ada' },
  { key: 'joiner', role: 'Bench Joiner', company: 'Iverson Joinery', place: 'Leeds', min: 32000, max: 41000, type: 'Full-time', who: 'tom' },
  { key: 'brand', role: 'Brand Designer', company: 'Haddad Ceramics', place: 'Remote', min: 45000, max: 60000, type: 'Contract', who: 'noor' },
  { key: 'shop', role: 'Shop Assistant', company: 'Haddad Ceramics', place: 'Brighton', min: 24000, max: 28000, type: 'Part-time', who: 'noor' },
];

export const PROFILE_LINE = 'I run a two-person studio making furniture from reclaimed oak.';
export const IMPORT_LINE = '184 connections counted, not copied.';
