const prefersLessMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default prefersLessMotion;
