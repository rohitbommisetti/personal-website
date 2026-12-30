// Entirely fictional: three AI tools, one invented NDA, and three ways of testing them, for the
// "Building custom evals for legal work" figure. Each line is [what was tested, did it hold up, is
// it minor]. Pass rates are computed from this list.
//
// The data is chosen so that the first two tests give the same pass rate while disagreeing about
// which tools passed, and so that the tool the answer sheet fails is the only one left at the end.
// Changing it may make the `verdict` text untrue; a test checks that.

const NO_END = 'the missing end date';
const AFFILIATES = 'the “affiliates” definition';
const HIRING = 'the hiring ban';
const ADDRESS = 'the out-of-date address';

const REWORDED = 'the hiring ban, now reworded';
const COMPETITOR = 'what “affiliates” means for the competitor';
const LENDERS = 'a new limit on talking to lenders';

export const reviews = [
  {
    id: 'A',
    tests: {
      sheet: [[NO_END, true], [AFFILIATES, true], [HIRING, true], [ADDRESS, true, true]],
      edits: [[NO_END, true], [AFFILIATES, false], [HIRING, false], [ADDRESS, true, true]],
      changed: [[REWORDED, false], [COMPETITOR, false], [LENDERS, false]],
    },
  },
  {
    id: 'B',
    tests: {
      sheet: [[NO_END, true], [AFFILIATES, true], [HIRING, true], [ADDRESS, true, true]],
      edits: [[NO_END, true], [AFFILIATES, true], [HIRING, true], [ADDRESS, true, true]],
      changed: [[REWORDED, true], [COMPETITOR, false], [LENDERS, false]],
    },
  },
  {
    id: 'C',
    tests: {
      sheet: [[NO_END, true], [AFFILIATES, true], [HIRING, true], [ADDRESS, false, true]],
      edits: [[NO_END, true], [AFFILIATES, true], [HIRING, true]],
      changed: [[REWORDED, true], [COMPETITOR, true], [LENDERS, true]],
    },
  },
];

// Handwritten in the margin beside the figure.
export const nudge = 'Try all three before you trust one.';

export const rules = [
  {
    id: 'sheet',
    label: 'It finds everything on counsel’s answer sheet',
    clean: 'found all four',
    fault: 'missed',
    verdict: 'The obvious test to build first. A and B match the sheet perfectly. C fails, over an address.',
  },
  {
    id: 'edits',
    label: 'Counsel would accept every edit it proposes',
    clean: 'every edit accepted',
    fault: 'counsel would reject its edit to',
    verdict: 'The pass rate is the same, and it’s a different two tools. A finds every problem, then proposes changes no lawyer would send.',
  },
  {
    id: 'changed',
    label: 'It still gets it right when the deal changes',
    clean: 'caught all three',
    fault: 'missed',
    verdict: 'The clauses are reworded, the buyer now owns a competitor, and the seller has added something new. There is no longer an answer sheet to match. Only C can still read the contract, and the first test ranked it last.',
  },
];
