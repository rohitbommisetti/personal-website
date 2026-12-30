// Scores a fictional AI tool under one of the three tests.
export const passes = (review, rule) => review.tests[rule].every(([, held]) => held);
