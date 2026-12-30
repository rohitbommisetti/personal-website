// Selected work, told as stories. `demo` names an interactive figure from components/figures.js.

const projects = [
  {
    id: 'renovus',
    title: 'Rewiring a private equity firm',
    where: 'Renovus Capital Partners',
    when: '2024–present',
    body: `
{#renovus-1} Success is a difficult thing to interrupt. Among small buyout firms, returns at [Renovus](https://renovuscapital.com) have ranked [first in the world four years running](comment:ranking), which is a very good reason to keep doing things the way you always have. So I started with a live demo. The firm was using ChatGPT, I thought it should be on Claude, and the most persuasive argument I could make was to show it working. We switched. Thirty days later, about ninety-five percent of the firm was using it.

{#renovus-2} I lead AI at Renovus. I defined the firm's strategy, from where we invest to how each team changes the way it works, and then built much of what the strategy called for: custom skills for deals, fund administration and portfolio monitoring, a contract reviewer now used on live deals, and the training that brought more than fifty colleagues along. The work now reaches past our own walls. I've advised the leadership of [two portfolio companies on AI strategies of their own](comment:companies), and I'm driving one of those programs from roadmap to rollout.

{#renovus-3} What makes this consequential is what Renovus owns. Its companies work in education, healthcare, technology and professional services, and nearly everything they sell is something a person knows how to do. [Thrive Holdings and Long Lake](comment:buyers) were founded to find out what [[ai|artificial intelligence]] makes possible in businesses like these. I get to pursue the same question inside a firm that was already running, where every improvement has to win over someone who has done the job well for years without it.
`,
  },
  {
    id: 'evaluation',
    title: 'Building custom evals for legal work',
    where: 'Renovus Capital Partners',
    when: '2024–present',
    demo: 'review',
    notes: {
      redline: 'Crosby publishes a benchmark of its own, RedlineBench, which tests how models handle a contract negotiation over several turns.',
    },
    body: `
{#nda-1} Before a private equity firm can look closely at a company, somebody has to read a non-disclosure agreement. I led the team that built an AI tool to do the first review. It's used on live deals, and what took thirty to sixty minutes now takes five to ten. That left the harder question of whether anyone should believe it, so I designed the [[evaluation|evals]] that test it against outside counsel.

{#nda-2} The question took me a long way into AI and the law. I visited [Crosby](https://crosby.ai), an AI-native law firm, at [its headquarters in New York](comment:crosby),[^redline] and thought hard about how you build evals for work that can be verified. I was sure that contract review qualified. A lawyer has already marked up the document, so there is an answer sheet, and all that remains is to compare.

{#nda-3} I had mistaken the answer sheet for the knowledge. It records what a good lawyer concluded about one contract, and says nothing about how they knew: why a clause that is harmless in one deal is unacceptable in the next, or what they would have noticed had the facts been different. A model can reproduce every answer on the sheet and still have none of the judgment that produced them.

{#nda-4} Here is an invented case. Three AI tools review the same NDA, which a seller has sent to a private equity buyer. Counsel's answer sheet lists four problems: confidentiality that never expires, a definition of “affiliates” that binds every company the buyer owns, a hiring ban buried in the fine print, and a notice address that's out of date. The tools never change. You choose the test.
`,
  },
  {
    id: 'memory',
    concept: 'institutional-memory', // where it sits on the map, when that isn't its own id
    title: 'Giving a firm a memory',
    where: 'Renovus Capital Partners',
    when: '2024–present',
    body: `
{#memory-1} A firm that has been investing for more than fifteen years has seen a great deal, and a model can use none of it until somebody puts it within reach. I co-built the data foundation that did this for Renovus, gathering its fund and portfolio records into one place and bringing on more than forty companies in twelve weeks.

{#memory-2} Keeping that memory current is a [[coordination]] problem, and it's mine. I own portfolio reporting at Renovus, which means that every quarter I need numbers, by a hard deadline, from the CFOs and VPs of Finance at more than forty companies. None of them report to me, and most are about twice my age. I have a date to enforce and no authority to enforce it with, so it comes down to persuasion, persistence, and making it easier to answer me than to put me off. I've become very good at this. One quarter, with forty-three percent of the companies in, I got us to eighty percent in a day.

{#memory-3} I also rebuilt the reporting itself around AI agents. Most of the manual work went away and the close now finishes five days sooner, which leaves people more time to decide whether the numbers make sense.

{#memory-4} I've come to see [[institutional-memory|institutional memory]] as something a firm has to build on purpose, since an agent can draw only on what somebody took the trouble to write down.
`,
  },
  {
    id: 'moshi',
    title: 'Predicting who comes back to the hospital',
    where: 'MoSHI Lab, University of Pittsburgh and Carnegie Mellon',
    when: '2019–2020',
    body: `
{#moshi-1} Someone has pancreatic surgery, recovers, and is sent home. The hospital can no longer see how they're doing. Their phone and their Fitbit go on recording anyway, and at [[moshi|MoSHI Lab]] we wanted to know whether that record could tell us [who was about to be readmitted](comment:study). I still think it's a lovely idea, that the phone in your pocket might notice you were getting worse before anyone else did.

{#moshi-2} My job was to turn those traces into something a model could learn from, one patient and one day at a time. The difficulty was in the gaps. A missing day might mean a flat battery. It might also mean the worst day of someone's month, spent in bed with the Fitbit on a nightstand, and the spreadsheet shows the same empty cell for both.

{#moshi-3} Somebody has to decide how to treat that cell, and the decision shapes what the model will believe about every patient it meets. It's made long before there are any results to argue over, usually by whoever is cleaning the data. In this case, that was me.
`,
  },
  {
    id: 'mindmaze',
    title: 'Helping a company find what it knows',
    where: 'MindMaze, product internship',
    when: 'Aug–Dec 2023',
    body: `
{#mindmaze-1} [[mindmaze|MindMaze]] builds AI neurotherapeutics and takes them from clinical trials to FDA clearance. That puts neuroscientists and engineers on the same problem without giving them the same vocabulary. They can use one word for two different things, and both be right.

{#mindmaze-2} I arrived as a product intern and took an internal knowledge platform from concept to launch, for a company of more than two hundred people, working with the scientists, the engineers and the Chief Product Officer. A place to store documents would mostly have helped those who already knew what to search for. I kept returning to another question: who needs to find this, and what would *they* call it?

{#mindmaze-3} Three months after launch, adoption had reached seventy percent, and people were spending forty percent less time looking for things.
`,
  },
  {
    id: 'colab',
    title: 'Starting a founder community from zero',
    where: 'University of Pittsburgh',
    when: '2022–2023',
    body: `
{#colab-1} Plenty of companies begin as a conversation between two people who might easily never have met. I co-founded [[colab|CoLab]] at the University of Pittsburgh to make those conversations more likely among students who wanted to start something, and I served as its president.

{#colab-2} All a community has to offer is the people in it, which is an awkward thing to advertise when there aren't any. We began with no members and had to ask the first ones to believe in a room that was still mostly empty. So we built the thing that makes people come back, a next time: two event series, running on a schedule you could count on. Within a year there were more than fifty of us, and we had formed alliances with founder groups at Stanford and Michigan.

{#colab-3} It was my first experience of running something in which nobody could be told what to do. People came because they wanted to, and they stayed when they had a hand in it. I've worked in more formal places since, and have found this to be true of them more often than the org chart suggests.
`,
  },
];

export default projects;
