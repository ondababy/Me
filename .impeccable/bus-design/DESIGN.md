---
name: Adrian Onda portfolio
colors:
  night: "#0d1430"
  raised: "#18224a"
  amber: "#ffb81c"
  field: "#2346c7"
  coral: "#e2452f"
  sign: "#101116"
  text: "#f1f4ff"
  soft: "#b4bfe3"
  line: "#34427c"
typography:
  display: { fontFamily: Archivo, fontStretch: "125%", fontWeight: 800, letterSpacing: "-0.03em" }
  body: { fontFamily: Archivo, fontStretch: "100%", fontWeight: 400, fontSize: "17px", lineHeight: 1.6 }
rounded: { card: 14px, control: 99px }
---

# Design

A night bus route through Adrian's work. The idea comes from his own commuting guide, AISaanKa?. The reference he chose (Dec 2026) is https://derickespinosa.site: from it come the dark ground, very wide headings, portrait beside the headline, moving strip, clock, theme switch, selectable skills and large closing name. Its lime, mono labels, section numbers, skill percentages and identical cards are deliberately not used.

## Color
- Dark is the default theme; light swaps the ground to white and uses `field` blue for links and the route line. The choice is saved in `localStorage`.
- Amber is a field, not only an accent: portrait panel, experience section, main buttons, lit dots.
- Blue field: services and contact. Both field colours stay the same in both themes.
- Skill lines `--l1` to `--l5` have darker versions in the light theme so they stay visible on white.

## Type
Archivo, one variable file, self-hosted in `client/src/assets/fonts`. Headings use its widest cut; everything else its normal width. Sentence case.

## Parts
- **Dot sign** (`DotSign.jsx`): canvas, 5x7 letters, capitals A to Z and spaces only. Hero sign has a pause button. Footer sign shows the name.
- **Route line** (`Header.jsx`): the header's lower edge fills from stop to stop as the page scrolls.
- **Ticket** (`Ticket.jsx`): choosing a service punches a hole; "Start this request" fills the first line of the form and keeps anything already typed. It replaces the earlier payslip card.
- **Project board** (`Projects.jsx`): names left, one large drawing right; pictures sit above each name on tablets and phones.
- **Bus** (`Experience.jsx`): rides the line with `position: sticky`; an `overflow` on any parent will stop it.
- **Skill map** (`Skills.jsx`): a line per group, a stop per tool. Choosing a project lights the tools it uses, from `uses` in `portfolioData.js`.

## Layout
- 1280px container through `--gutter`. Order: hero, about, services, projects, experience, skills, certificates, contact.
- Menu button at 1000px and below; single column at 760px and below.

## Rules
- Project pictures are drawings, not screenshots. Swap in real screenshots when the sites are public.
- No skill percentages, no invented numbers, no gallery, no CV download, no links to AIM in-house systems.
- Motion: sign wipe, route lines drawing in, ticket punch, picture wipe. All off under reduced motion.
