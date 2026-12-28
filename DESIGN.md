---
name: Adrian Onda portfolio
colors:
  ground: "#0b0e19"
  text: "#f1f3fa"
  soft: "#a2aac0"
  line: "#262c3f"
  accent: "#ffb81c"
  ground-light: "#ffffff"
  text-light: "#0b0e19"
  soft-light: "#565e75"
typography:
  display: { fontFamily: Archivo, fontStretch: "125%", fontWeight: 700, letterSpacing: "-0.035em" }
  body: { fontFamily: Archivo, fontStretch: "100%", fontWeight: 400, fontSize: "17px", lineHeight: 1.6 }
rounded: { photo: 6px, control: 99px }
---

# Design

Simple and minimal, with one cool idea: a dot display. The changing words, the portrait, the project pictures and the closing name are all drawn in the same round dots. Everything else is plain text on one background. Adrian asked for this in Dec 2026 after the fuller night-bus version (kept in `.impeccable/bus-design`).

## Color
- One ground for the whole page, no coloured bands. Dark by default; the light theme is white with ink dots.
- Amber is the only accent: main buttons, lit words, one detail in each project picture.

## Type
Archivo, one self-hosted variable file. Widest cut for headings, normal width for the rest. Section headings are small; only the opening and the contact heading are large.

## Parts
- **Dot engine** (`dots.js`): draws a grid of dots and moves each dot from its old size to its new one.
- **DotSign**: 5x7 capitals A to Z and spaces. Words come from `signs` in `portfolioData.js`; if they change, change the hidden text in `Hero.jsx` too. Has a pause button.
- **DotImage**: turns any picture into dots. `photo` is for photographs; drawings use white, grey, black (empty) and amber.
- **projectArt.js**: one 60 by 48 drawing per project. Replace with real screenshots when the sites are public.
- **Services**: one open at a time. "Start this request" fills the form and keeps anything already typed.

## Layout
- 1200px container. Heading in the left third, content in the right two thirds, one column on phones.
- Space separates sections. Lines appear only between services and under form fields.

## Rules
- Add nothing decorative outside the dot display.
- No skill percentages, no invented numbers, no gallery, no CV download, no links to AIM in-house systems.
- Motion: dots changing, dots moving away from the mouse, services opening. All off under reduced motion.
