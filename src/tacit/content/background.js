// "A little about me", plus the dates behind the map. The chronology isn't printed on the page: it
// gives each experience its dates in the map's panel, and its position on the Time view through
// `spans` (decimal years: 2019.45 is mid-June 2019).

export const background = {
  heading: 'A little about me.',
  body: `
{#through-line} [[ai|AI]] has been a through-line in my life much before the ChatGPT moment. From teaching to research to deploying AI across enterprises, I've seen multiple variations of the same technology across different settings.

{#drawn} I'm drawn to hard problems and working with good people. I want to build a better future. I believe in taking your work seriously, but not yourself.

{#free-time} In my free time, I like to read, go on long hikes, and catch up with friends.
`,
};

export const chronology = [
  {
    id: 'inspirit',
    when: 'Jun–Jul 2019',
    name: 'Inspirit AI',
    text: 'Instructor. Taught AI to three cohorts of high school students in Delhi, Mumbai and Bangalore, alongside Stanford graduate students and alumni.',
    spans: [[2019.45, 2019.58]],
  },
  {
    id: 'moshi',
    when: '2019–2020',
    name: 'MoSHI Lab',
    text: 'Oncology research at a joint University of Pittsburgh and Carnegie Mellon lab.',
    spans: [[2019.65, 2020.6]],
  },
  {
    id: 'colab',
    when: '2022–2023',
    name: 'CoLab',
    text: 'Co-founder and president of a student founder community at the University of Pittsburgh.',
    spans: [[2022.1, 2023.4]],
  },
  {
    id: 'mindmaze',
    when: 'Aug–Dec 2023',
    name: 'MindMaze',
    text: 'Product intern at an AI neurotherapeutics company. Led an internal knowledge platform from concept to launch.',
    spans: [[2023.6, 2023.98]],
  },
  {
    id: 'pitt',
    when: '2023',
    name: 'University of Pittsburgh',
    text: 'B.A. in Economics.',
  },
  {
    id: 'renovus',
    when: 'Oct 2024–present',
    name: 'Renovus Capital Partners',
    text: 'Portfolio analyst. Leads AI at the firm, with work across portfolio operations and healthcare services deals.',
    spans: [[2024.78, 2026.98]],
  },
  {
    // Drawn on the Time view, but not a line on the résumé. 'early' is off the scale, to the left.
    id: 'india',
    mapOnly: true,
    when: 'the first decade, and the summer of 2019',
    name: 'India',
    spans: ['early', [2019.45, 2019.58]],
  },
];

// Photographs sit in the margin beside the first paragraphs, above any notes. Put files in
// public/tacit/ and add an entry; with no entries, the page simply has more white space.
export const photographs = [
  {
    src: '/tacit/taj-mahal-2019.jpg',
    width: 900,
    height: 676,
    alt: 'Rohit and three friends from the teaching team, grinning in front of the Taj Mahal.',
    caption: 'The Taj Mahal with some of the teaching team, June 2019.',
  },
];
