import React, { useEffect, useRef } from 'react';
import { invitations } from '../content/concepts';
import { conceptById, conceptFor, placeOf, resolvePassage } from '../lib/library';
import { changeMarks, useMarks } from '../lib/memory';
import { connectedTo } from '../lib/graph';
import { Blocks, Inline } from '../components/Text';
import { figures } from '../components/figures';
import { useApp } from '../components/context';
import Link from '../components/Link';

const KINDS = { person: 'the author', destination: 'the reason for this page', interest: 'an interest', experience: 'an experience', idea: 'an idea' };
const nameOf = (id) => conceptById[id].name;

const Invitation = ({ onPair, onPick, marked }) => (
  <div className="invitation">
    <h2>The same document, unfolded.</h2>
    <p>Every word here is also in the text. Pick one to read the passages behind it. Then pick another, or draw a line to it, and I’ll tell you what the first has to do with the second.</p>
    <p>You could start with</p>
    <ul>
      {invitations.map(([a, b]) => (
        <li key={a + b}>
          <button type="button" className="textual" onClick={() => onPair(a, b)}>{nameOf(a)} and {nameOf(b)}</button>
        </li>
      ))}
    </ul>
    {marked.length > 0 && (
      <>
        <p>You’ve highlighted something under</p>
        <ul>
          {marked.map((id) => (
            <li key={id}><button type="button" className="textual" onClick={() => onPick(id)}>{nameOf(id)}</button></li>
          ))}
        </ul>
      </>
    )}
  </div>
);

// The reader's own highlights, beside mine.
const Yours = ({ marks }) => {
  if (!marks.length) return null;
  return (
    <section className="yours" aria-label="Your highlights">
      <p className="facts">You highlighted</p>
      <ul>
        {marks.map((m) => (
          <li key={`${m.block}:${m.start}`}>
            <p><mark>{m.text}</mark></p>
            <p className="source">
              From <Link href={placeOf(m.block).href}>{placeOf(m.block).source}</Link>
              <button type="button" className="quiet" aria-label={`Remove highlight: ${m.text.slice(0, 40)}`} onClick={() => changeMarks((list) => list.filter((other) => other !== m))}>Remove</button>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
};

const Connection = ({ steps }) => {
  if (!steps.length) return null;
  const from = nameOf(steps[0].from);
  const to = nameOf(steps[steps.length - 1].to);
  return (
    <section className="connection" aria-label={`From ${from} to ${to}`}>
      {steps.length > 1 && <p className="route">There’s no direct line from {from} to {to}, but there is a way through.</p>}
      {steps.map((step) => (
        <div key={step.to}>
          <h3>{nameOf(step.from)} <span className="joined">to</span> {nameOf(step.to)}</h3>
          <p className="hand"><Inline text={step.note} /></p>
        </div>
      ))}
    </section>
  );
};

// Neighbouring paragraphs from the same section read as one passage with one source line.
const gather = (refs) =>
  refs.map(resolvePassage).reduce((groups, passage) => {
    const last = groups[groups.length - 1];
    if (last && last.section === passage.section) last.blocks = [...last.blocks, ...passage.blocks];
    else groups.push({ ...passage });
    return groups;
  }, []);

const Passage = ({ passage }) => {
  const Demo = passage.whole && passage.section.demo && figures[passage.section.demo];
  return (
    <section className="passage">
      <Blocks section={passage.section} blocks={passage.blocks} />
      {Demo && <Demo />}
      <p className="source">
        From <Link href={passage.href}>{passage.section.source}</Link>
      </p>
    </section>
  );
};

const Panel = ({ selected, steps, onPick, onPair }) => {
  const { closePanel } = useApp();
  const scroller = useRef(null);
  const concept = conceptById[selected];
  const marks = useMarks().filter((m) => placeOf(m.block));

  useEffect(() => {
    if (scroller.current) scroller.current.scrollTop = 0;
  }, [selected, steps.length]);

  return (
    <aside className="panel day" ref={scroller} data-open={concept ? true : undefined} aria-label="Reading panel" tabIndex={-1}>
      {!concept && <Invitation onPair={onPair} onPick={onPick} marked={[...new Set(marks.map((m) => conceptFor(m.block)))]} />}
      {concept && (
        <div key={selected} className="panel-content">
          <button type="button" className="close" onClick={closePanel} aria-label="Close" title="Close (Esc)">
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8" /></svg>
          </button>
          <div aria-live="polite">
            <Connection steps={steps} />
            <header>
              <h2>{concept.name}</h2>
              <p className="facts">{concept.dates || KINDS[concept.kind]}</p>
            </header>
          </div>
          <Yours marks={marks.filter((m) => conceptFor(m.block) === selected)} />
          {gather(concept.passages).map((passage) => <Passage key={passage.ref} passage={passage} />)}
          <div className="next">
            <p>{concept.name} connects to</p>
            <ul>
              {connectedTo(selected).map((id) => (
                <li key={id}><button type="button" className="textual" onClick={() => onPick(id)}>{nameOf(id)}</button></li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Panel;
