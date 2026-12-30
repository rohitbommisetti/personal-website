const essay = {
  slug: 'things-we-never-write-down',
  title: 'The Things We Never Write Down',
  description: 'On tacit knowledge, the work of making it legible to a machine, and how long it takes to learn whether an expert was right.',
  date: 'December 2026',
  illustration: 'unwritten',
  concept: 'tacit-knowledge',
  photographs: [
    {
      src: '/tacit/mitsuru-kawai-2014.jpg',
      width: 900,
      height: 630,
      alt: 'Mitsuru Kawai in a white Toyota hard hat and work jacket, arms folded, standing in a forging plant.',
      caption: 'Mitsuru Kawai in the forging department, February 2014. Photograph: Bloomberg, via The Japan Times.',
    },
  ],
  notes: {
    kawai: '[“‘Gods’ edging out robots at Toyota facility”](https://www.japantimes.co.jp/news/2014/04/07/business/gods-edging-out-robots-at-toyota-facility/), Bloomberg, in *The Japan Times*, April 7, 2014.',
    polanyi: 'Michael Polanyi, *The Tacit Dimension*, 1966.',
    scott: 'James C. Scott, *Seeing Like a State*, 1998.',
    bio: 'An average of 10.5 years, among drugs that were approved. BIO, [Clinical Development Success Rates](https://go.bio.org/rs/490-EHZ-999/images/ClinicalDevelopmentSuccessRates2011_2020.pdf), 2011–2020.',
  },
  body: `
{#toyota} In 2014, in a corner of Toyota's oldest plant, workers were hammering glowing metal into crankshafts by hand. The company had perfectly good machines for the job and went on using them. But Mitsuru Kawai, who had been there for half a century, believed that an automated process could only be improved by people who still possessed the skill it had replaced. “To be the master of the machine,” he told Bloomberg, “you have to have the knowledge and the skills to teach the machine.”[^kawai]

{#polanyi} I have spent much of the past year at [[renovus|Renovus]], a private equity firm, discovering how much is hidden in the word *teach*. The knowledge I've been trying to give our machines belongs to senior investment professionals, and a great deal of it is what Michael Polanyi called [[tacit-knowledge|tacit]]. “We can know more than we can tell,” he wrote.[^polanyi]

{#investor} Consider an experienced investor reading about a company for the first time. Halfway through a document that seems unobjectionable, they slow down. The growth is real, but it comes from the wrong customers; the founder has answered a slightly different question from the one that was asked. Press them for the rule and they will offer one, quite sincerely, and it won't account for what they just did. The judgment came first, assembled from hundreds of companies studied and mostly declined. The rule was composed afterwards, as a courtesy to whoever asked.

{#records} My work has been an attempt to make some of that judgment legible to a machine. I helped bring more than fifteen years of [[institutional-memory|fund and portfolio records]] into one place, so that a model can be asked what the firm has seen before, and I've written Claude skills that set out how a particular piece of analysis ought to be done. Records preserve a decision, and sometimes the reasons given for it. They seldom preserve the option that was rejected, or the detail that made someone uneasy before they could say why.

{#legibility} The political scientist James C. Scott used *legibility* to describe what states impose on the things they govern. To the official, a forest becomes a volume of timber, and whatever isn't timber drops out of the account.[^scott] Writing a skill involves a milder version of the same act. I decide which parts of an expert's reasoning to keep, and the model has no way of knowing that there were others.

{#verifiability} Yet omission isn't the deepest difficulty. Suppose I could transcribe an investor's reasoning in full. I would have a faithful account of what that person believes, and still no means of establishing whether they were right. That is a question of [[evaluation|verifiability]], and legibility doesn't answer it.

{#training} The distinction matters because models learn in both registers. In pre-training, they absorb what has been written down, so legibility is enough. In reinforcement learning, they attempt something and the attempt is scored, which presumes that somebody can score it. A program can be run against its tests this afternoon. A private equity investment takes five to seven years to declare itself, and by then the original judgment is tangled up with interest rates, timing and luck.

{#horizon} It is this last problem, of work whose results arrive years after the decisions that shaped them, that draws me to [[tacit|Tacit]]. The investments I see at Renovus are a small version of this. [[life-sciences|Medicine]] has a harder one: a successful drug spends about ten years getting from its first human trial to approval.[^bio] In both, people commit enormous sums on the strength of expert judgment, and the verdict comes too late to improve the next decision. I've thought a good deal about how the wait might be shortened.

{#doubt} An expert's approval isn't an outcome, and I don't know how reliably one predicts the other. At Renovus, I have mostly been asking whether a machine can read what we know. The question I'd most like to work on is the one that follows: how could we find out sooner whether it's right?
`,
};

export default essay;
