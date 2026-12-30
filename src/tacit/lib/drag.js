// One pointer gesture, from press to release, shared by the word you pull off the page and the line
// you draw on the map. Nothing happens until the pointer has really moved, so a click is still a
// click; once it has, the click that follows is swallowed.
export const drag = (e, { threshold = 6, accept = () => true, onStart, onMove, onEnd }) => {
  if (e.button !== 0 || !e.isPrimary || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const { pointerId, clientX, clientY, pointerType } = e;
  const root = document.documentElement;
  let started = false;
  let last = { x: clientX, y: clientY };

  const swallow = (event) => {
    event.preventDefault();
    event.stopPropagation();
  };
  const stop = (cancelled) => {
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', up);
    window.removeEventListener('pointercancel', cancel);
    window.removeEventListener('blur', cancel);
    window.removeEventListener('keydown', key, true);
    if (!started) return;
    root.classList.remove('is-dragging');
    setTimeout(() => window.removeEventListener('click', swallow, true), 0);
    onEnd({ ...last, cancelled });
  };
  const move = (event) => {
    if (event.pointerId !== pointerId) return;
    last = { x: event.clientX, y: event.clientY };
    const dx = last.x - clientX;
    const dy = last.y - clientY;
    if (!started) {
      if (Math.hypot(dx, dy) < threshold) return;
      if (!accept({ dx, dy, pointerType })) {
        stop(true);
        return;
      }
      started = true;
      root.classList.add('is-dragging');
      window.getSelection().removeAllRanges();
      window.addEventListener('click', swallow, true);
      onStart({ x: clientX, y: clientY, pointerType });
    }
    onMove(last);
  };
  const up = (event) => event.pointerId === pointerId && stop(false);
  const cancel = () => stop(true);
  const key = (event) => {
    if (!started) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.key === 'Escape') stop(true);
  };
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', up);
  window.addEventListener('pointercancel', cancel);
  window.addEventListener('blur', cancel);
  window.addEventListener('keydown', key, true);
};
