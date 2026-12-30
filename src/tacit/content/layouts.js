// Where each concept sits on the map, composed by hand. Positions are percentages of the stage.
// Every entry is [x, y] for a wide stage and [x, y] for a narrow one.

// ---- Connections: a line from Rohit to Tacit, with everything else growing off it ----
const connections = {
  organizations: [[24, 12], [73, 7]],
  coordination: [[45, 8], [28, 13]],
  colab: [[52, 22], [30, 22]],
  renovus: [[61, 38], [52, 29]],
  ai: [[38, 35], [26, 37]],
  india: [[16, 40], [14, 45]],
  inspirit: [[9, 20], [37, 46]],
  evaluation: [[75, 23], [82, 33]],
  'tacit-knowledge': [[88, 11], [83, 41]],
  'scientific-intelligence': [[87, 37], [78, 49]],
  rohit: [[9, 57], [18, 55]],
  tacit: [[91, 57], [76, 63]],
  mindmaze: [[67, 73], [54, 76]],
  'institutional-memory': [[42, 71], [28, 85]],
  writing: [[21, 80], [16, 70]],
  moshi: [[55, 87], [74, 91]],
  'life-sciences': [[76, 91], [82, 77]],
};

// ---- Time: experiences on a scale of years, ideas beneath the work that raised them ----
// The first decade is off the scale, before the break.
export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
export const onWideScale = (year) => 20 + (year - 2019) * 9.5; // percent from the left
export const onNarrowScale = (year) => 17 + (year - 2019) * 10; // percent from the top
export const EARLY = { wide: [3, 13], narrow: [3, 11] };
export const AXIS = { wide: 47, narrow: 14 };

const time = {
  india: [[3, 13], [20, 4]],
  inspirit: [[onWideScale(2019.45), 24], [20, 20]],
  moshi: [[onWideScale(2019.65), 35], [20, 26]],
  colab: [[onWideScale(2022.1), 24], [20, 48]],
  mindmaze: [[onWideScale(2023.6), 35], [20, 64]],
  renovus: [[onWideScale(2024.78), 24], [20, 76]],
  tacit: [[85.5, 12], [20, 96]],
  rohit: [[3, 60], [58, 4]],
  ai: [[onWideScale(2019.45), 60], [50, 20]],
  'life-sciences': [[onWideScale(2019.65), 70], [50, 26]],
  organizations: [[onWideScale(2022.1), 60], [50, 48]],
  coordination: [[onWideScale(2022.1), 70], [50, 53]],
  'institutional-memory': [[onWideScale(2023.6), 90], [50, 64]],
  evaluation: [[onWideScale(2024.78), 60], [50, 74]],
  'tacit-knowledge': [[onWideScale(2024.78), 70], [50, 79]],
  'scientific-intelligence': [[onWideScale(2024.78), 80], [50, 84]],
  writing: [[88, 90], [50, 96]],
};

// ---- Interest: a sheet folded in four, with some things lying across the folds ----
const interest = {
  ai: [[23, 13], [25, 8]],
  inspirit: [[14, 27], [20, 18]],
  evaluation: [[33, 30], [28, 27]],
  'life-sciences': [[77, 13], [75, 8]],
  moshi: [[87, 27], [80, 18]],
  'scientific-intelligence': [[68, 30], [74, 27]],
  organizations: [[23, 88], [25, 93]],
  coordination: [[33, 71], [28, 83]],
  writing: [[77, 88], [75, 93]],
  'tacit-knowledge': [[67, 71], [74, 74]],
  'institutional-memory': [[86, 74], [74, 83]],
  tacit: [[50, 17], [50, 34]],
  renovus: [[21, 50], [17, 45]],
  colab: [[34, 57], [24, 57]],
  mindmaze: [[79, 50], [83, 45]],
  rohit: [[50, 50], [50, 45]],
  india: [[50, 80], [50, 63]],
};

export const views = [
  {
    id: 'connections',
    label: 'Connections',
    caption: 'Pick a word to read what’s behind it. Draw a line to another to see how I got there.',
    anchor: 'center',
    positions: connections,
  },
  {
    id: 'time',
    label: 'Time',
    caption: 'Experiences to scale; interests and ideas beneath the work that raised them.',
    anchor: 'start',
    positions: time,
  },
  {
    id: 'interest',
    label: 'Interest',
    caption: 'One sheet, folded in four. The things lying across a fold belong to both sides.',
    anchor: 'center',
    positions: interest,
  },
];
