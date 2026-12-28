import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

/* 5x7 dot-matrix letters. Each number is one column, lowest bit at the top. */
const LETTERS = {
  A: [0x7e, 0x11, 0x11, 0x11, 0x7e], B: [0x7f, 0x49, 0x49, 0x49, 0x36], C: [0x3e, 0x41, 0x41, 0x41, 0x22],
  D: [0x7f, 0x41, 0x41, 0x41, 0x3e], E: [0x7f, 0x49, 0x49, 0x49, 0x41], F: [0x7f, 0x09, 0x09, 0x09, 0x01],
  G: [0x3e, 0x41, 0x49, 0x49, 0x7a], H: [0x7f, 0x08, 0x08, 0x08, 0x7f], I: [0x41, 0x7f, 0x41],
  J: [0x20, 0x40, 0x41, 0x3f, 0x01], K: [0x7f, 0x08, 0x14, 0x22, 0x41], L: [0x7f, 0x40, 0x40, 0x40, 0x40],
  M: [0x7f, 0x02, 0x0c, 0x02, 0x7f], N: [0x7f, 0x04, 0x08, 0x10, 0x7f], O: [0x3e, 0x41, 0x41, 0x41, 0x3e],
  P: [0x7f, 0x09, 0x09, 0x09, 0x06], Q: [0x3e, 0x41, 0x51, 0x21, 0x5e], R: [0x7f, 0x09, 0x19, 0x29, 0x46],
  S: [0x46, 0x49, 0x49, 0x49, 0x31], T: [0x01, 0x01, 0x7f, 0x01, 0x01], U: [0x3f, 0x40, 0x40, 0x40, 0x3f],
  V: [0x1f, 0x20, 0x40, 0x20, 0x1f], W: [0x3f, 0x40, 0x38, 0x40, 0x3f], X: [0x63, 0x14, 0x08, 0x14, 0x63],
  Y: [0x07, 0x08, 0x70, 0x08, 0x07], Z: [0x61, 0x51, 0x49, 0x45, 0x43],
};
const LIT = '#ffb81c';
const UNLIT = '#2b2c33';
const HOLD = 3000;
const WIPE = 800;

const toColumns = (word) => [...word].flatMap((char, i) => [...(i ? [0] : []), ...(LETTERS[char] ?? [0, 0])]);
const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* alignTo: id of an element whose left edge the lettering lines up with. */
const DotSign = ({ words, label, alignTo }) => {
  const canvas = useRef(null);
  const shown = useRef(-1);
  const [paused, setPaused] = useState(false);
  const [still] = useState(prefersStill);
  const cycles = words.length > 1 && !still;

  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext('2d');
    const art = words.map(toColumns);
    const longest = Math.max(...art.map((columns) => columns.length));
    let grid = null;
    let frame = 0;
    let timer = 0;

    const draw = (before, after, edge) => {
      const { cols, rows, pitch, inset, top, width, height } = grid;
      const lit = new Path2D();
      const unlit = new Path2D();
      const radius = pitch * 0.39;
      for (let c = 0; c < cols; c += 1) {
        const bits = (c < edge ? after : before)?.[c - inset] ?? 0;
        for (let r = 0; r < rows; r += 1) {
          const on = c === edge || (r >= top && r < top + 7 && (bits >> (r - top)) & 1);
          const path = on ? lit : unlit;
          const x = (c + 0.5) * pitch;
          const y = (r + 0.5) * pitch + grid.offset;
          path.moveTo(x + radius, y);
          path.arc(x, y, radius, 0, Math.PI * 2);
        }
      }
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = UNLIT;
      ctx.fill(unlit);
      ctx.fillStyle = LIT;
      ctx.fill(lit);
    };

    const measure = () => {
      const box = el.getBoundingClientRect();
      if (!box.width) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const left = alignTo ? Math.max(0, document.getElementById(alignTo).getBoundingClientRect().left - box.left) : box.width * 0.02;
      /* the hero sign keeps room at the right for its pause button */
      const pitch = (box.width - left - (alignTo ? 60 : left)) / longest;
      const needed = Math.ceil(box.height / pitch);
      const rows = needed % 2 ? needed : needed + 1;
      el.width = box.width * ratio;
      el.height = box.height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      grid = {
        pitch,
        rows,
        cols: Math.ceil(box.width / pitch),
        inset: Math.round(left / pitch),
        top: (rows - 7) / 2,
        offset: (box.height - rows * pitch) / 2,
        width: box.width,
        height: box.height,
      };
      draw(null, art[shown.current], grid.cols + 1);
    };

    const change = () => {
      const before = art[shown.current];
      shown.current = (shown.current + 1) % words.length;
      const start = performance.now();
      const step = (now) => {
        const part = Math.min(1, Math.max(0, now - start) / WIPE);
        draw(before, art[shown.current], part < 1 ? Math.floor(part * grid.cols) : grid.cols + 1);
        if (part < 1) frame = requestAnimationFrame(step);
        else if (cycles && !paused) timer = setTimeout(change, HOLD);
      };
      frame = requestAnimationFrame(step);
    };

    const stop = () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };

    if (still) shown.current = 0;
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(el);
    const watch = new IntersectionObserver(([entry]) => {
      stop();
      if (!entry.isIntersecting || still) return;
      if (shown.current < 0) change();
      else {
        measure();
        if (cycles && !paused) timer = setTimeout(change, HOLD);
      }
    });
    watch.observe(el);
    return () => {
      stop();
      resize.disconnect();
      watch.disconnect();
    };
  }, [words, alignTo, paused, still, cycles]);

  return (
    <div className="sign">
      <canvas ref={canvas} role="img" aria-label={label} />
      {cycles && (
        <button type="button" onClick={() => setPaused(!paused)}>
          {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
          <span className="sr-only">{paused ? 'Play the sign' : 'Pause the sign'}</span>
        </button>
      )}
    </div>
  );
};

export default DotSign;
