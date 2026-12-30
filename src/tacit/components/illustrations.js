// Small ink drawings, keyed by the name content files use. To add one, draw it on a 120 x 88
// grid with strokes; colour and weight come from the stylesheet (.illustration). One shape in
// each is highlighter (.marker), and it goes under the part the essay is about.
import React from 'react';

const drawings = {
  // A page whose last lines never got written.
  unwritten: (
    <>
      <path d="M36 48l57-1 1 21-58 1z" className="marker" />
      <path d="M30 9c18-2 40-1 57 0 1 24 1 48-1 70-19 1-38 1-57-1 0-23-1-46 1-69" />
      <path d="M39 22c5-3 8 3 13 0s8 3 13 0 8 2 12 0M39 32c6-3 9 3 14 0s9 3 13 0M39 42c4-3 8 3 13 0s9 3 13 0 7 2 11 0" className="thin" />
      <path d="M39 53h38M39 63h29" className="thin" strokeDasharray="1.5 5" />
      <path d="M105 40c-5 6-12 13-20 20l-3 6 6-2c7-7 14-14 20-21z" />
    </>
  ),
};

const Illustration = ({ name }) =>
  drawings[name] ? (
    <span className="illustration" aria-hidden="true">
      <svg viewBox="0 0 120 88">{drawings[name]}</svg>
    </span>
  ) : null;

export default Illustration;
