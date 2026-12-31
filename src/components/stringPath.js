const POINTS = 60;

// A plucked string moves as a sum of standing waves. The higher ones fade
// first, so the sharp bend at the pluck point turns into one smooth swing.
const offsetAt = (x, { at, size }, seconds) => {
  let offset = 0;
  for (let n = 1; n <= 6; n += 1) {
    offset += (Math.sin(n * Math.PI * at) / n ** 2)
      * Math.sin(n * Math.PI * x)
      * Math.cos(n * 30 * seconds)
      * Math.exp(-n * 1.7 * seconds);
  }
  return (offset * size * 2) / (Math.PI ** 2 * at * (1 - at));
};

// An SVG path for a string that is 1000 units wide. Without a pluck it is
// straight. at is where it was plucked, from 0 (left end) to 1 (right end).
const stringPath = (y, pluck, seconds) => {
  const points = [];
  for (let i = 0; i <= POINTS; i += 1) {
    const x = i / POINTS;
    points.push(`${x * 1000},${(y + (pluck ? offsetAt(x, pluck, seconds) : 0)).toFixed(2)}`);
  }
  return `M${points.join('L')}`;
};

export default stringPath;
