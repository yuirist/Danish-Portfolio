// jsdom has no matchMedia and can't play videos. The tests run with less motion,
// so nothing starts by itself.
window.matchMedia = () => ({ matches: true });
window.HTMLMediaElement.prototype.play = () => Promise.resolve();
