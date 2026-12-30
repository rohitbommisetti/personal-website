// Everything on the map. A concept never carries its own copy: `passages` points at paragraphs
// that already exist in Read mode, and the panel renders those same paragraphs.
//
//   'intro#summer'                     a paragraph on the homepage
//   'background', 'letter'             a whole section
//   'project:colab'                    a whole project
//   'essay:things-we-never-write-down#records'
//
// The first passage is where Read mode scrolls to when you come back from the map.

const concepts = [
  { id: 'rohit', kind: 'person', label: 'Rohit', passages: ['intro#hello', 'intro#interests', 'background#drawn', 'background#free-time'] },
  { id: 'india', kind: 'experience', label: 'India', passages: ['intro#summer'] },
  { id: 'inspirit', kind: 'experience', label: 'Inspirit AI', passages: ['intro#summer'] },
  { id: 'ai', kind: 'interest', label: 'Artificial intelligence', passages: ['background#through-line', 'intro#summer', 'intro#since'] },
  { id: 'moshi', kind: 'experience', label: 'MoSHI Lab', passages: ['project:moshi'] },
  { id: 'life-sciences', kind: 'interest', label: 'Life sciences', passages: ['intro#interests', 'letter#pull'] },
  { id: 'colab', kind: 'experience', label: 'CoLab', passages: ['project:colab'] },
  { id: 'mindmaze', kind: 'experience', label: 'MindMaze', passages: ['project:mindmaze'] },
  { id: 'renovus', kind: 'experience', label: 'Renovus', passages: ['project:renovus'] },
  { id: 'evaluation', kind: 'idea', label: 'Evaluation', passages: ['project:evaluation', 'essay:things-we-never-write-down#verifiability'] },
  { id: 'organizations', kind: 'interest', label: 'Organizations', passages: ['intro#interests'] },
  { id: 'coordination', kind: 'idea', label: 'Coordination', passages: ['project:memory#memory-2'] },
  { id: 'writing', kind: 'interest', label: 'Writing', passages: ['essay:things-we-never-write-down#legibility'] },
  { id: 'institutional-memory', kind: 'idea', label: 'Institutional memory', passages: ['project:memory', 'essay:things-we-never-write-down#records'] },
  { id: 'tacit-knowledge', kind: 'idea', label: 'Tacit knowledge', passages: ['essay:things-we-never-write-down#polanyi', 'essay:things-we-never-write-down#investor'] },
  { id: 'scientific-intelligence', kind: 'idea', label: 'Scientific intelligence', passages: ['essay:things-we-never-write-down#horizon', 'essay:things-we-never-write-down#doubt'] },
  { id: 'tacit', kind: 'destination', label: 'Tacit', passages: ['letter', 'intro#recently'] },
];

export default concepts;

// Pairs offered as a starting point when nothing is selected.
export const invitations = [
  ['renovus', 'tacit'],
  ['evaluation', 'tacit-knowledge'],
  ['india', 'ai'],
];
