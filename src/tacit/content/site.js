// Identity, contact details and the homepage prose.
//
// Copy is written in a small Markdown-like notation (see lib/markup.js):
//   {#id}               names a paragraph, so Explore mode can point at it
//   [[concept]]         a word that also exists on the map; [[concept|other words]] to rename it
//   [text](url)         an ordinary link
//   *emphasis*          italics
//   [text](comment:name) words with a comment on them, from comments.js
//   [^key]              a margin note, defined in that file's `notes`
//   ?? at line start    marks the paragraph as a hypothesis

export const site = {
  title: 'Rohit at Tacit',
  subtitle: 'On intelligence, organizations, and finding my way back to building things.',
  author: 'Rohit Bommisetti',
  place: 'Philadelphia, open to San Francisco',
  date: 'December 2026',
  independence: 'An independent personal project. Not affiliated with or endorsed by Tacit Labs.',
  description:
    'A personal publication by Rohit Bommisetti on artificial intelligence, the life sciences, and how people organize themselves to build difficult things.',
};

// Every link here is hidden until it has a value, so nothing on the page is ever dead.
export const contact = {
  email: '', // TODO: add the address you want to publish
  linkedin: 'https://www.linkedin.com/in/rohitbommisetti',
  website: '/', // bommisetti.org
  resume: '', // TODO: put the PDF in public/tacit/, then set this to '/tacit/<file name>.pdf'
};

export const intro = {
  body: `
{#hello} Hi, I'm Rohit.

{#summer} In the summer of 2019, I traveled across [[india|India]] teaching [[ai|artificial intelligence]] [alongside Stanford graduate students](comment:india). I was seventeen, a few weeks out of high school, and having an unreasonable amount of fun.

{#since} I've been following that summer ever since: into [[moshi|oncology research]], a [[colab|community of student founders]] I helped start, and a company where I built software with [[mindmaze|neuroscientists]]. Today I lead AI at [[renovus|Renovus]], a private equity firm that invests in what people know. Thrive Holdings and Long Lake were created to buy services businesses and remake them with AI. I'm doing that work from inside a traditional firm, with the companies it already owns and the habits it already has.

{#interests} Three interests run through all of it: artificial intelligence, the [[life-sciences|life sciences]], and how a small number of people [[organizations|organize themselves]] to build something difficult.

{#recently} [Tacit](https://tacitlabs.co/) is where the three meet. It is trying to teach machines what the best scientists know, and to find out whether the machines have really learned it, which is the problem I'd most like to spend my time on. I made this site to show you how I think and what I've built, because I want to join your strategic operations team and help you build Tacit.
`,
  portrait: {
    src: '/tacit/portrait.webp',
    width: 1254,
    height: 1254,
    alt: 'Rohit Bommisetti in a navy blazer and white shirt, smiling, hands folded on a wooden table.',
    caption: 'Dressed for the occasion.',
  },
  // The handwritten note beneath the photograph.
  aside: 'Highlighted words are also places on a map. Pick one, or pull it off the page. Select any sentence to highlight it yourself; only you will see it.',
  signature: 'Rohit',
};

export const writing = {
  heading: 'Writing',
};

export const work = {
  heading: 'What I’ve built so far.',
};

export const letter = {
  heading: 'Why Tacit',
  body: `
{#why} An investment takes five to seven years to show whether the person who made it was right. I've spent the past year teaching machines to do some of that person's work, and I keep running into the same wall: I can capture what an expert thinks long before anyone can tell me whether the expert was correct.

{#problem} Medicine has the same wall, built higher. Tacit describes drug discovery as “the world's most complex long-horizon task,” and it is building the evaluations and learning environments that could tell us sooner when the reasoning is good. I've worked on a small version of that problem, deciding when an AI's reading of a contract can be trusted. I'd like to work on the version where the answer matters to a patient.

{#offer} What I know how to do is take something important that belongs to nobody and make it work. At Renovus, I made the case for AI, set the strategy, built the tools, trained the people, and carried it into the portfolio. On your strategic operations team, I'd do the same with whatever stands between your scientists and their work: find it, fix it, and own it until it stays fixed.

{#experts} There's a part of this I'd especially like to take on. [LifeSciBench](https://openai.com/index/introducing-life-sci-bench/) drew on 173 scientists to write its tasks and 453 experts to review them. Behind a number like that is somebody getting hundreds of very busy people to do careful work by a certain date. I do a version of this every quarter, with the CFOs of more than forty companies, and I've come to enjoy it more than is probably normal.

{#heart} Those are the sensible reasons. The truer one is that I care about this. My family moved to America for healthcare, and I've wanted to work on medicine ever since. I do my best work when I love the subject, and I love this one. This time I'm letting my heart lead, and I trust the rest of me to keep up.

{#next} I want to spend the next several years helping to build Tacit, among people who know far more biology than I do. I'd love to do it with you.
`,
  signature: 'Rohit',
};

export const colophon = {
  line: 'An independent personal project, built over the holidays 🎄',
  body: `
The idea of one document with two interfaces owes a good deal to [Linus Lee](https://thesephist.com), who writes about giving ideas a surface you can touch; to [Bret Victor](https://worrydream.com), whose explorable explanations are the reason a word in these pages can be dragged; and to the notebooks of [Ink & Switch](https://www.inkandswitch.com).

Yellow means one thing throughout: this word is also on the map. Green is whatever you highlight yourself, and it stays in your browser. The picture on the first page is a young fern, still curled up, set in the dots of a dot-grid notebook. The spiral, the warm paper, the dots and the dark map are a nod to [Tacit's own site](https://tacitlabs.co).

Titles are set in EB Garamond and everything else in Schibsted Grotesk, a pairing that keeps close to theirs, and the pen is Nothing You Could Do. The site collects nothing about you. It keeps your place in the essay, and which words you've looked at, in your own browser.
`,
};
