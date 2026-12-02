// The trail the walker follows on the Studies page. One function so the server
// render and the browser (which re-lays it out for the real width) draw the same
// path. Coordinates are in pixels: the SVG viewBox matches the container size,
// so the character keeps its size on every screen.

/** Where on the trail (0..1) the character stands at 0% and at 100%. */
export const START = 0.04;
export const END = 0.9;
/** Where the finish flag stands. */
export const FLAG = 0.965;

export const mapProgress = (p: number) => START + (END - START) * Math.min(1, Math.max(0, p));

export function trailHeight(width: number) {
  return width < 560 ? 190 : 210;
}

/** A gentle uphill path with soft hills, as an SVG path string. */
export function buildTrail(width: number, height: number): string {
  const padX = 28;
  const x0 = padX;
  const x1 = width - padX;
  const base = height - 36;
  const rise = Math.min(height * 0.28, 50);
  const amp = Math.min(height * 0.1, 18);
  const waves = Math.max(1.5, width / 420);
  const pts: string[] = [];
  for (let x = x0; x <= x1; x += 6) {
    const t = (x - x0) / (x1 - x0);
    const y = base - rise * t - amp * Math.sin(t * Math.PI * 2 * waves);
    pts.push((pts.length ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1));
  }
  return pts.join(' ');
}

/** A faint ridgeline behind the trail. */
export function buildRidge(width: number, height: number): string {
  const pts: string[] = [];
  for (let x = 0; x <= width; x += 8) {
    const t = x / width;
    const y = height * 0.34 + Math.sin(t * Math.PI * 3.2 + 1) * 10 + Math.sin(t * Math.PI * 8) * 3;
    pts.push((pts.length ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1));
  }
  return pts.join(' ');
}
