import React from 'react';

// The name, with one faint line of highlighter beneath it.
const Wordmark = ({ as: Tag = 'span', className = '', carried = false }) => (
  <Tag className={`wordmark ${className}`} aria-label="Rohit at Tacit">
    <span aria-hidden="true" className="wordmark-set">
      <svg className="wordmark-line" viewBox="0 0 600 14" preserveAspectRatio="none">
        <path d="M2 3C120 0 260 2.500 390 1.500S560 1 598 2.500L600 11.500C470 13.500 330 11 210 12.500S60 14 0 12Z" />
      </svg>
      <span className="wordmark-word" data-concept={carried ? 'rohit' : undefined}>Rohit</span>
      {' at '}
      <span className="wordmark-word" data-concept={carried ? 'tacit' : undefined}>Tacit</span>
    </span>
  </Tag>
);

export default Wordmark;
