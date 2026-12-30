// "A little about me", plus the dates behind the map. The chronology isn't printed on the page: it
// gives each experience its dates in the map's panel, and its position on the Time view through
// `spans` (decimal years: 2019.45 is mid-June 2019).

export const background = {
  heading: 'A little about me.',
  body: `
{#india} I lived in [[india|India]] for the first decade of my life. When I went back in the summer of 2019 to teach artificial intelligence, in Delhi, Mumbai and Bangalore, eight hours a day for six weeks, some of the students were my own age. It's a humbling way to find out whether you understand something. What I remember best is the first time their models recognized photos they had taken themselves. It still seems a little miraculous to me, and I'd like to keep it that way.

{#doctors} [[life-sciences|Medicine]] is the subject I keep coming back to. So far that has meant an oncology lab and a neurotherapeutics company, and in both I was the one building things for people who knew the science far better than I did. I came away with a lasting respect for how much can depend on the one person who knows the answer.

{#institutions} Startups interest me for a related reason. A handful of people take on something that would ordinarily require an institution, before anyone has settled whose job is whose. I started a community for founders in college to be near more of it, and I'm still fascinated by what happens to [[organizations]] when a new technology arrives: [who changes first, and what gets left behind](comment:boundaries).

{#cultures} I grew up between two cultures, which is good training for working between scientists and everybody else.

{#notebooks} I read a lot, biographies especially, and I [[writing|write]] to find out what I think. Much of that happens in paper notebooks, and I will admit to caring about the paper. This website is partly an attempt to make some software that feels like one. When I'm doing neither, I'm probably on a trail or in the ocean.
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
