# Design

A spacious, professional portfolio in navy and blue. The payslip idea Adrian chose (Dec 2026) stays as one card in the services section; the full-page payslip was dropped for a more professional look.

## Color
- Navy `#14234f` (from the tie in the portrait): headings, services and contact bands, footer
- Blue `#2a55c5`: links, main buttons, current section; hover `#1f429e`
- Tint `#eef2fb`: hero, experience band, illustration backgrounds; panel `#a9c0f2` behind the portrait
- Ink `#17213f`, secondary text `#505c7e`, hairline `#d6def0`
- Coral `#c8405a`: the "Open for sidelines" stamp and small details in illustrations only

## Type
Manrope throughout. Headings 700 with tight tracking, up to 4rem; body 450 at 17px.

## Layout
- 1200px container. Order: hero, about, services (payslip), projects, experience, skills and certificates, contact
- Hero: headline left, cut-out portrait right, standing on the bottom edge of the section
- Projects: two wide tiles, then three; single column on phones
- Menu button below 960px

## Rules
- Project pictures are drawn illustrations (`ProjectArt.jsx`), not screenshots. Swap in real screenshots when available.
- The payslip shows no money amounts and no employer letterhead.
- Motion: portrait rises on load, commuting route redraws on hover; off under reduced motion.
- No gallery, no CV download, no linking of AIM in-house systems.
