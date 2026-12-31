// Calls start once, as soon as enough of an element is on screen. share is how
// much that is, from 0 to 1. It measures by itself, because an
// IntersectionObserver sometimes misses an element when the page jumps to it
// while it loads. Returns a function that stops waiting.
const onFirstView = (element, share, start) => {
  const waiting = new AbortController();
  const check = () => {
    const { top, bottom, height } = element.getBoundingClientRect();
    const shown = Math.min(bottom, window.innerHeight) - Math.max(top, 0);
    if (shown < height * share) return;
    waiting.abort();
    start();
  };
  ['scroll', 'resize', 'load'].forEach((name) => {
    window.addEventListener(name, check, { passive: true, signal: waiting.signal });
  });
  check();
  return () => waiting.abort();
};

export default onFirstView;
