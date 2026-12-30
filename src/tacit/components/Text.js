import React, { useId, useState } from 'react';
import { headingId, parseInline } from '../lib/markup';
import { EXPLORE, conceptAt } from '../lib/library';
import Link from './Link';
import Comment from './Comment';
import { useApp } from './context';
import { figures } from './figures';

const Note = ({ number, text }) => {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <>
      <button
        type="button"
        className="note-ref"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`Note ${number}`}
        onClick={() => setOpen(!open)}
      >
        {number}
      </button>
      <span className="note" id={id} role="note" data-open={open || undefined}>
        <span className="note-number" aria-hidden="true">{number}</span>
        <Inline text={text} />
      </span>
    </>
  );
};

export const ConceptLink = ({ id, children }) => {
  const { pick, pull, selected } = useApp();
  if (id === selected) return children; // already open in the Explore panel
  return (
    <Link href={`${EXPLORE}?concept=${id}`} className="concept" data-concept={id} onNavigate={() => pick(id)} draggable={pull ? false : undefined} onPointerDown={pull && ((e) => pull(e, id))}>
      {children}
    </Link>
  );
};

export const Inline = ({ text, notes = {}, numbers = {} }) =>
  parseInline(text).map((token, i, tokens) => {
    const note = (t) => <Note number={numbers[t.key]} text={notes[t.key]} />;
    const next = tokens[i + 1];
    if (token.type === 'text' && next && next.type === 'note') {
      // Keep a note's number on the same line as the word it follows.
      const cut = token.text.lastIndexOf(' ') + 1;
      return <React.Fragment key={i}>{token.text.slice(0, cut)}<span className="with-note">{token.text.slice(cut)}{note(next)}</span></React.Fragment>;
    }
    switch (token.type) {
      case 'concept':
        return <ConceptLink key={i} id={token.id}>{token.text}</ConceptLink>;
      case 'link':
        if (token.href.startsWith('comment:')) return <Comment key={i} name={token.href.slice(8)}>{token.text}</Comment>;
        return <Link key={i} href={token.href}>{token.text}</Link>;
      case 'em':
        return <em key={i}>{token.text}</em>;
      case 'note':
        return i > 0 && tokens[i - 1].type === 'text' ? null : <React.Fragment key={i}>{note(token)}</React.Fragment>;
      default:
        return <React.Fragment key={i}>{token.text}</React.Fragment>;
    }
  });

const Wavy = () => (
  <svg className="wavy" aria-hidden="true" width="8" height="100%">
    <defs>
      <pattern id="wavy-line" width="8" height="18" patternUnits="userSpaceOnUse">
        <path d="M4 0C7.2 3 7 6 4 9S1 15 4 18" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </pattern>
    </defs>
    <rect width="8" height="100%" fill="url(#wavy-line)" />
  </svg>
);

// Renders blocks from a section. In Read mode paragraphs carry ids and know which concept they
// belong to; in the Explore panel the same paragraphs are rendered without either.
export const Blocks = ({ section, blocks = section.blocks, addressable = false }) => {
  const numbers = {};
  section.blocks.forEach((b) => {
    if (b.text) parseInline(b.text).forEach((t) => t.type === 'note' && !numbers[t.key] && (numbers[t.key] = Object.keys(numbers).length + 1));
  });
  return blocks.map((block, i) => {
    if (block.type === 'heading') return <h2 key={i} id={addressable ? headingId(block.text) : undefined}>{block.text}</h2>;
    if (block.type === 'figure') {
      const Figure = figures[block.name];
      return <Figure key={i} />;
    }
    const at = addressable && block.id ? conceptAt(`${section.id}#${block.id}`) : undefined;
    return (
      <p key={i} id={addressable ? block.id : undefined} data-block={block.id && `${section.id}#${block.id}`} data-at={at} className={block.hypothesis ? 'hypothesis' : undefined}>
        {block.hypothesis && (
          <>
            <Wavy />
            <span className="sr-only">A guess: </span>
          </>
        )}
        <Inline text={block.text} notes={section.notes} numbers={numbers} />
      </p>
    );
  });
};
