import React from 'react';
import { isInternal } from '../lib/router';
import { useApp } from './context';

const isPlainClick = (e) => !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

// Real hrefs throughout, so links can be copied, opened in tabs and followed without JavaScript.
const Link = ({ href, onNavigate, children, ...props }) => {
  const { go } = useApp();
  const handleClick = (e) => {
    if (!isInternal(href) || !isPlainClick(e)) return;
    e.preventDefault();
    if (onNavigate) onNavigate();
    else go(href);
  };
  const external = /^https?:/.test(href);
  return (
    <a href={href} onClick={handleClick} {...(external ? { rel: 'noreferrer' } : {})} {...props}>
      {children}
    </a>
  );
};

export default Link;
