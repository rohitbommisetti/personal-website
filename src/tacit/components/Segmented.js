import React from 'react';

// Two or three choices with one pill beneath them. The pill travels; the words don't.
// Children are the options, already links or buttons, each marked current by its own attribute.
const Segmented = ({ at, label, as: Tag = 'div', children, className = '' }) => {
  const options = React.Children.toArray(children);
  return (
    <Tag className={`segmented ${className}`} role={Tag === 'nav' ? undefined : 'group'} aria-label={label} style={{ '--n': options.length, '--at': at }}>
      <span className="segmented-pill" aria-hidden="true" />
      {options}
    </Tag>
  );
};

export default Segmented;
