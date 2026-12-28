import { useEffect, useRef } from 'react';
import { createDots, onTheme } from './dots';

const EMPTY = 0.22;

const shrink = (source, width, height) => {
  const small = document.createElement('canvas');
  small.width = width;
  small.height = height;
  const ctx = small.getContext('2d', { willReadFrequently: true });
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(source, 0, 0, width, height);
  return small;
};
const pixels = (canvas) => canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;

/* Reads a picture at one pixel per dot, plus a blurred copy used to sharpen photos. */
const sample = async (src, cols, rows) => {
  const image = new Image();
  image.src = src;
  await image.decode();
  const sharp = shrink(image, cols, rows);
  const tiny = shrink(sharp, Math.round(cols / 6), Math.round(rows / 6));
  return { sharp: pixels(sharp), blurred: pixels(shrink(tiny, cols, rows)) };
};
const toneAt = (data, i) => (0.3 * data[i * 4] + 0.59 * data[i * 4 + 1] + 0.11 * data[i * 4 + 2]) / 255;
const clamp = (value) => Math.min(1, Math.max(0, value));

/* photo: bright areas become big dots on dark, dark areas become big dots on light. */
const toLevels = ({ sharp, blurred }, photo) => {
  const light = document.documentElement.dataset.theme === 'light';
  const count = sharp.length / 4;
  const levels = new Float32Array(count);
  const marks = new Uint8Array(count);
  for (let i = 0; i < count; i += 1) {
    const tone = toneAt(sharp, i);
    const solid = sharp[i * 4 + 3] / 255;
    if (!photo) {
      levels[i] = tone * solid + EMPTY * (1 - solid);
      marks[i] = sharp[i * 4] - sharp[i * 4 + 2] > 60 ? 1 : 0;
    } else if (light) {
      levels[i] = clamp((1 - tone) * 1.12) ** 1.15 * solid;
    } else {
      const crisp = clamp(tone + (tone - toneAt(blurred, i) * (blurred[i * 4 + 3] / 255)) * 0.9);
      levels[i] = clamp(crisp * 1.15) ** 0.8 * solid;
    }
  }
  return [levels, marks];
};

const DotImage = ({ src, label, cols, rows, photo = false }) => {
  const canvas = useRef(null);
  const dots = useRef(null);

  useEffect(() => {
    const el = canvas.current;
    const display = createDots(el, { cols, rows, faint: photo ? 0 : undefined });
    dots.current = display;
    const move = (event) => {
      if (event.pointerType !== 'mouse') return;
      const box = el.getBoundingClientRect();
      display.point(event.clientX - box.left, event.clientY - box.top);
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', display.release);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', display.release);
      display.destroy();
    };
  }, [cols, rows, photo]);

  useEffect(() => {
    let live = true;
    let data = null;
    const show = () => {
      dots.current.refresh();
      if (data) dots.current.show(...toLevels(data, photo));
    };
    sample(src, cols, rows).then((result) => {
      if (!live) return;
      data = result;
      show();
    }).catch(() => { /* picture failed to load: the label still describes it */ });
    const stop = onTheme(show);
    return () => {
      live = false;
      stop();
    };
  }, [src, cols, rows, photo]);

  return <canvas ref={canvas} className="dots" style={{ aspectRatio: `${cols} / ${rows}` }} role="img" aria-label={label} />;
};

export default DotImage;
