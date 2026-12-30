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
  description:
    'A personal publication by Rohit Bommisetti on artificial intelligence, the life sciences, and how people organize themselves to build difficult things.',
};

// Every link here is hidden until it has a value, so nothing on the page is ever dead.
export const contact = {
  email: '', // TODO: add the address you want to publish
  linkedin: 'https://www.linkedin.com/in/rohitbommisetti',
  website: '/', // bommisetti.org
  resume: '/tacit/rohit-bommisetti-resume.pdf',
};

export const intro = {
  body: `
{#hello} Hi, I'm Rohit.

{#summer} In the summer of 2019, I traveled across [[india|India]] teaching [[ai|artificial intelligence]] [alongside Stanford graduate students](comment:india). I was seventeen, a few weeks out of high school, and having an unreasonable amount of fun.

{#since} I've been following that summer ever since: into [[moshi|oncology research]], a [[colab|community of student founders]] I helped start, and a company where I built software with [[mindmaze|neuroscientists]]. Today I lead AI at [[renovus|Renovus]], a private equity firm that invests in what people know.

{#interests} Three interests run through all of it: artificial intelligence, the [[life-sciences|life sciences]], and how a small number of people [[organizations|organize themselves]] to build something difficult.

{#recently} [Tacit](https://tacitlabs.co/) is where the three meet. It is trying to teach machines what the best scientists know, and to find out whether the machines have really learned it, which is the problem I'd most like to spend my time on. I made this site to show you how I think and what I've built.
`,
  portrait: {
    src: '/tacit/portrait.webp',
    width: 1254,
    height: 1254,
    alt: 'Rohit Bommisetti in a navy blazer and white shirt, smiling, hands folded on a wooden table.',
    caption: 'Dressed for the occasion.',
  },
  // The note beneath the photograph.
  aside: 'Words underlined in yellow are also places on a map. Pick one, or pull it off the page. Select any sentence to highlight it yourself; only you will see it.',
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
{#pull} Long-horizon problems fascinate me. Medicine has a particularly compelling pull for me across all my endeavors.

{#foothills} Tacit is working on a foundational problem in the life sciences which I believe is important, and worth contributing to. There are a few times in your life where you get the opportunity to stand at the foothills of the exponential of a technology completely changing a field. We are right there with biology.

{#why} I want to work on Tacit's strategic operations team because of one question: how can we find out sooner whether an expert is right? With a new drug, it can take ten years to know, and some patients don't have that long. You're building the evaluations that could shorten that wait.

{#offer} Your scientists will do the hard part. I'd take care of whatever stands between them and their work. I'm good at taking something important that belongs to nobody and making it work. Every quarter, I get numbers on a deadline from the CFOs of more than forty companies, none of whom report to me, and I've come to enjoy it more than is probably normal.

{#heart} Those are the sensible reasons. The truer one is that I care about this. My family moved to America for healthcare, and I've wanted to work on medicine ever since. I do my best work when I love the subject, and I love this one.

{#mission} Nicole & Anne: I'd love to contribute to your mission. There hasn't been a single day over the holidays where I stopped thinking about Tacit Labs. This website is an ode to that.

{#arena} There are hard problems, and there are good problems. I believe Tacit is working on both. I've long wanted to come back to the arena and get back to building again.

{#together} I'd love to do it with you.
`,
  signature: 'Rohit',
};

export const colophon = {
  line: 'An independent personal project, built over the holidays 🎄',
  body: `
The idea of one document with two interfaces owes a good deal to [Linus Lee](https://thesephist.com), who writes about giving ideas a surface you can touch; to [Bret Victor](https://worrydream.com), whose explorable explanations are the reason a word in these pages can be dragged; and to the notebooks of [Ink & Switch](https://www.inkandswitch.com).

Yellow means one thing throughout: this word is also on the map. Green is whatever you highlight yourself, and it stays in your browser. The picture on the first page is a young fern, still curled up, set in the dots of a dot-grid notebook. The spiral and the dots under the map are a nod to [Tacit's own site](https://tacitlabs.co).

Titles and the essay are set in EB Garamond and everything else in Schibsted Grotesk, a pairing that keeps close to theirs, and the pen is Nothing You Could Do. The site collects nothing about you. It keeps your place in the essay, and which words you've looked at, in your own browser.
`,
};
