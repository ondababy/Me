/* A small dot display drawn on canvas. Every dot has a size from 0 to 1; changing the
   picture moves each dot from its old size to its new one, column by column. */
const PUSH_RADIUS = 120;
const PUSH = 9;
const ease = (t) => 1 - (1 - t) ** 4;

export const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const createDots = (canvas, { cols, rows, duration = 700, spread = 600, faint = 0.23, onRest }) => {
  const ctx = canvas.getContext('2d');
  const still = prefersStill();
  const size = cols * rows;
  let from = new Float32Array(size);
  let to = new Float32Array(size);
  let marks = new Uint8Array(size);
  let start = 0;
  let resting = true;
  let frame = 0;
  let pitch = 0;
  let colors = [];
  const pointer = { x: 0, y: 0, power: 0, goal: 0 };

  const sizeAt = (i, now) => {
    if (resting) return to[i];
    const t = Math.min(1, Math.max(0, (now - start - ((i % cols) / cols) * spread) / duration));
    return from[i] + (to[i] - from[i]) * ease(t);
  };

  const paint = (now) => {
    if (!pitch) return;
    const paths = [new Path2D(), new Path2D(), new Path2D()];
    for (let i = 0; i < size; i += 1) {
      const level = sizeAt(i, now);
      if (level < 0.03) continue;
      let x = ((i % cols) + 0.5) * pitch;
      let y = (Math.floor(i / cols) + 0.5) * pitch;
      if (pointer.power > 0.01) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const distance = Math.hypot(dx, dy) || 1;
        if (distance < PUSH_RADIUS) {
          const push = (Math.sin((distance / PUSH_RADIUS) * Math.PI) * PUSH * pointer.power) / distance;
          x += dx * push;
          y += dy * push;
        }
      }
      const radius = level * pitch * 0.46;
      const path = paths[level <= faint ? 0 : 1 + marks[i]];
      path.moveTo(x + radius, y);
      path.arc(x, y, radius, 0, Math.PI * 2);
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    paths.forEach((path, i) => {
      ctx.fillStyle = colors[i];
      ctx.fill(path);
    });
  };

  const tick = (now) => {
    frame = 0;
    if (!resting && now - start > duration + spread) {
      resting = true;
      onRest?.();
    }
    pointer.power += (pointer.goal - pointer.power) * 0.14;
    paint(now);
    if (!resting || pointer.power > 0.01 || pointer.goal) frame = requestAnimationFrame(tick);
  };
  const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };

  const measure = () => {
    const width = canvas.clientWidth;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const style = getComputedStyle(canvas);
    colors = ['--dot-off', '--dot', '--dot-mark'].map((name) => style.getPropertyValue(name).trim());
    pitch = width / cols;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(rows * pitch * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    paint(performance.now());
  };

  const resize = new ResizeObserver(measure);
  resize.observe(canvas);

  return {
    show(levels, marked) {
      const now = performance.now();
      from = from.map((_, i) => sizeAt(i, now));
      to = levels;
      if (marked) marks = marked;
      if (still) {
        paint(now);
        return;
      }
      start = now;
      resting = false;
      wake();
    },
    refresh: measure,
    point(x, y) {
      if (still) return;
      Object.assign(pointer, { x, y, goal: 1 });
      wake();
    },
    release() { pointer.goal = 0; },
    destroy() {
      cancelAnimationFrame(frame);
      resize.disconnect();
    },
  };
};

/* Runs a function whenever the light or dark theme changes. */
export const onTheme = (run) => {
  const watch = new MutationObserver(run);
  watch.observe(document.documentElement, { attributeFilter: ['data-theme'] });
  return () => watch.disconnect();
};
