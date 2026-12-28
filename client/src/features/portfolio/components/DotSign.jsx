import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { createDots, onTheme, prefersStill } from './dots';

/* 5x7 letters. Each number is one column, lowest bit at the top. */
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
const ROWS = 7;
const HOLD = 2600;

const toColumns = (word) => [...word].flatMap((char, i) => [...(i ? [0] : []), ...(LETTERS[char] ?? [0, 0])]);
const widest = (words) => Math.max(...words.map((word) => toColumns(word).length));
const toLevels = (word, cols) => {
  const columns = toColumns(word);
  return Float32Array.from({ length: cols * ROWS }, (_, i) => ((columns[i % cols] >> Math.floor(i / cols)) & 1 ? 1 : 0.22));
};

/* Decorative: put the words in real text next to it. */
const DotSign = ({ words }) => {
  const canvas = useRef(null);
  const index = useRef(0);
  const hold = useRef(null);
  const [paused, setPaused] = useState(false);
  const [still] = useState(prefersStill);
  const cols = widest(words);
  const cycles = words.length > 1 && !still;

  useEffect(() => {
    let timer = 0;
    let seen = false;
    let halted = false;
    const wait = () => {
      clearTimeout(timer);
      if (!cycles || halted || !seen) return;
      timer = setTimeout(() => {
        index.current = (index.current + 1) % words.length;
        dots.show(toLevels(words[index.current], cols));
      }, HOLD);
    };
    const dots = createDots(canvas.current, { cols, rows: ROWS, duration: 420, spread: 520, onRest: wait });
    hold.current = (value) => {
      halted = value;
      wait();
    };
    const watch = new IntersectionObserver(([entry]) => {
      clearTimeout(timer);
      seen = entry.isIntersecting;
      if (seen) dots.show(toLevels(words[index.current], cols));
    });
    watch.observe(canvas.current);
    const stopTheme = onTheme(dots.refresh);
    return () => {
      clearTimeout(timer);
      watch.disconnect();
      stopTheme();
      dots.destroy();
    };
  }, [words, cols, cycles]);

  const toggle = () => {
    hold.current(!paused);
    setPaused(!paused);
  };

  return (
    <div className="sign">
      <canvas ref={canvas} className="dots" style={{ aspectRatio: `${cols} / ${ROWS}` }} aria-hidden="true" />
      {cycles && (
        <button type="button" className="icon-btn" onClick={toggle}>
          {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
          <span className="sr-only">{paused ? 'Play the changing words' : 'Pause the changing words'}</span>
        </button>
      )}
    </div>
  );
};

export default DotSign;
