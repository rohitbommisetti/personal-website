import { useEffect } from 'react';
import { prefersReducedMotion } from '../lib/transition';

// On small screens the reading panel covers the lower part of the map. When something is picked,
// bring it into the part that is still visible.
export const useSelectionInView = (stage, selected) => {
  useEffect(() => {
    const frame = stage.current && stage.current.parentElement;
    if (!selected || !frame || frame.scrollHeight <= frame.clientHeight + 1) return;
    const node = stage.current.querySelector(`[data-node="${selected}"]`);
    const offset = node.getBoundingClientRect().top - frame.getBoundingClientRect().top + frame.scrollTop;
    frame.scrollTo({ top: offset - frame.clientHeight * 0.22, behavior: prefersReducedMotion() || document.documentElement.classList.contains('is-pulling') ? 'auto' : 'smooth' });
  }, [stage, selected]);
};
