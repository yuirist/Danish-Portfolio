export const GRID = 32;

const toRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const brightness = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

// Turns the map of a logo into a list of dots. grey is how bright a dot is, from
// 0 to 1, while the logo has no colour.
export const logoDots = ({ colors, gap, map }) => {
  const palette = Object.fromEntries(Object.entries(colors).map(([key, hex]) => [key, toRgb(hex)]));
  const brightest = Math.max(...Object.keys(palette)
    .filter((key) => key !== gap)
    .map((key) => brightness(palette[key])));

  return map.trim().split('\n').flatMap((row, y) => [...row].flatMap((key, x) => {
    if (key === '.') return [];
    const color = palette[key];
    return [{
      x, y, color, grey: key === gap ? 0 : 0.42 + 0.58 * (brightness(color) / brightest),
    }];
  }));
};
