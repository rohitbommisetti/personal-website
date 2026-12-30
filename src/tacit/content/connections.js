// What Explore mode says when two things are picked one after the other. Order within a pair
// doesn't matter. Every node must be reachable from every other through these links: pairs with no
// note of their own are answered with the shortest route between them, so there are no dead ends.
// (A test checks both.) A note can have a comment on it: [the words](comment:name).

const connections = [
  ['renovus', 'tacit', 'At Renovus, I became interested in how you determine whether an AI system is performing expert work well enough to trust it. An investment takes years to answer that. So does a drug.'],
  ['colab', 'renovus', 'Both experiences taught me how much of building something involves getting other people excited enough to build it with you.'],
  ['mindmaze', 'tacit', 'Working alongside neuroscientists made me curious about how expertise travels across an organization, and what gets lost on the way.'],
  ['india', 'ai', 'This is where the story started, in the summer of 2019.'],
  ['rohit', 'tacit', 'Five letters each, two syllables, and the same last two letters. It isn’t the reason I’m interested, but it didn’t hurt.'],
  ['rohit', 'india', 'The first decade of my life, and a good many of the questions since.'],
  ['rohit', 'writing', 'I write to find out what I think.'],
  ['india', 'inspirit', 'One summer, three cities: Delhi, Mumbai and Bangalore.'],
  ['renovus', 'institutional-memory', 'Fifteen years of experience is only useful to a machine once somebody has put it within reach.'],
  ['ai', 'renovus', 'A traditional private equity firm isn’t where most people expect to meet AI. I lead it there, one team at a time.'],
  ['renovus', 'evaluation', 'I had outside counsel’s answers to test our NDA tool against, and thought that made the problem easy.'],
  ['evaluation', 'tacit-knowledge', 'An answer sheet records what the expert concluded. How they knew is the part it leaves out.'],
  ['tacit-knowledge', 'scientific-intelligence', 'A paper records what a scientist concluded. How they knew what to try next is much harder to find.'],
  ['scientific-intelligence', 'tacit', 'Biology has no quick way to check an answer. Building one is the part I’d most like to work on.'],
  ['life-sciences', 'tacit', 'I’ve wanted to work on medicine since I was young, and on AI since I was seventeen. I can give you good reasons for both, but the wanting came first.'],
  ['organizations', 'renovus', 'One of the questions I keep returning to is why we organize people into firms in the first place. Private equity lets me look at several of them up close.'],
  ['colab', 'coordination', 'Getting more than fifty people to show up without paying them is mostly coordination.'],
  ['coordination', 'organizations', 'Coase thought firms exist because coordinating through a market costs something. I wonder [what happens when that cost changes](comment:boundaries).'],
  ['mindmaze', 'institutional-memory', 'A knowledge platform is an attempt to let a company remember what its people know.'],
  ['institutional-memory', 'writing', 'An organization mostly remembers what somebody wrote down.'],
  ['moshi', 'life-sciences', 'My first work in the life sciences was with the data, and mostly with what was missing from it.'],
];

export default connections;
