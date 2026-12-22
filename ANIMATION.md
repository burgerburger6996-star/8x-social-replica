# 8x.social replica, animation catalogue

Every animation, its trigger and timing as built. Durations marked estimate were read visually in the 2026-12-22 analysis, not measured frame by frame. All pinned scrub sections are reversible.

## Global

- Load: hero image slow zoom 1.06 to 1 over 9s ease-out, headline masked rise fade 650ms, bottom copy stagger 150ms, notification slide fade 500ms. No preloader.
- Notification pill: cycles four messages every 3.4s (analysis 3 to 4s), fade slide down in 500ms, green dot pulse 1.6s loop.
- Header: hides translateY -100 percent scrolling down past 160px, reappears scrolling up, solid navy after 82 percent viewport height, 300ms ease.
- Buttons: hover lift 2px, icon circle slides right and rotates 8deg, 200ms. Outlined fills translucent. Nav brightens. No magnetic buttons, no custom cursor, none observed.
- Reveals: fade up 22px, 700ms ease-out, IntersectionObserver threshold 0.18, stagger by delay prop where used.
- Grain overlay fixed, 5 percent opacity, pointer-events none.
- Reduced motion media query collapses animation and transition durations.

## Brands

- One brief card wall: pinned 320vh scroll scrub. Card i reveals across progress 0.04 + i times 0.038 to 0.16 + i times 0.038, ease-out cubic, opacity, translateY 70px to 0, scale 0.86 to 1. First card starts scale about 1.85 offset toward centre and settles into its slot by progress 0.3. Columns parallax plus or minus 46px across the scrub, outer columns opposite rates. Heading middle line cycles three phrases at progress thirds, masked rise 450ms. Progress dashes fill per phrase.
- How it works: pinned 340vh, stage equals floor of progress times 4. Tab dotted track fills per stage progress. Stage body crossfade slide up 500ms on stage change, copy rise 450ms. Tab click smooth scrolls to stage centre. Counters: applied 0 to 1,200 and views 0 to 4.2M, ease-out cubic 1.2s and 1.6s when stage becomes active. Area chart line draws stroke dashoffset 1.4s. Split bars grow scaleX 1s. Floating chips bob 3.4s loop offset. Live feed cycles three items every 2.2s. Approve and Reject set row state on click.
- Machine: pinned 280vh, scroll advances five views by progress fifths. Button click swaps immediately and locks scroll advance 6s. Swap has halftone dot wipe overlay 600ms clip left to right fading out, content rise 450ms, bars regrow staggered 60ms. Visited buttons swap sparkle for blue check. Active button white with shadow.
- Interstitial: compact non-pinned block, both giant lines always visible with reveal rise, flows straight into the marquee. The old 190vh pin and the 92vh gradient band were removed 2026-12-23 after the user screenshot showed a full dead blue viewport with no such scene on the original.
- Logo marquee: linear translateX -50 percent, 34s loop, edge fade masks. Hover pause unverified, not built.
- World map: glowing continent dots pulse opacity 3.2s staggered by index, callouts static pills.
- Testimonials: per quote scroll progress, words light grey-blue to navy across progress 0.05 to 0.8, current word cobalt, 250ms colour transition, inline avatar pill after fourth word.
- Case bento: plus button hover rotates 90deg. Expand panel rises 34px fade 600ms in place below grid, other content pushed down, close collapses. One case open at a time.
- Pricing: pinned 270vh, pan holds panel one fully inset, then translates exactly one panel width plus gap across progress 0.14 to 0.86 smoothstep, resting with panel two fully inset. Expand: panel width transitions 600ms to about 90 percent, sibling compresses to 92px rotated label strip, pan resets to 0 while expanded. Strip click swaps expanded side. Back restores both panels and pan.
- Final CTA: BREAK OUT. translateY 120px to 0, scale 0.92 to 1, gradient background position shifts, scrubbed progress 0 to 0.85.

## Creators

- Ring light: pinned 340vh. One continuous SVG tube (770px outer, 70px stroke, butt caps) lights clockwise a quarter per step from a single arc, blurred bloom arc and closest-side radial glow, no segment seams or square glow edge. One stage index drives heading, paragraph, phone screen and lit quarter. Headings colour transition 180ms, active white with text glow, done pale blue, upcoming muted. Paragraph swaps rise 450ms. Phone screen swaps rise 500ms per stage.
- Calculator: giant GET PAID. horizontal parallax plus or minus 30px, phone vertical parallax plus or minus 35px across section progress. Sliders update totals immediately, monthly and phone totals digit roll 400ms ease-out between values. Live card cycles four states every 2s rise 400ms.
- Creator bento: each card translateY by its own speed factor, minus 58 to plus 56px across section progress, fixed slight rotation per card.
- Briefs stack: folder cards sticky stack with 14px top offset steps, left step highlight equals floor of progress times 5, active step expands its description. Tab click smooth scrolls to that card. Apply radios switch mode, Next advances progress step capped at 5, no submission.
- FAQ: single open accordion, answer max-height 350ms ease, plus rotates 45deg to x and fills white 350ms.
- App QR: iPhone Android toggle swaps QR pattern with rise fade 400ms, pressed state white pill.

## Technique notes

- Signature effects are DOM transforms, opacity, clipping and SVG, matching the analysis finding of no WebGL evidence on this site. Card wall is absolutely positioned DOM cards with scrubbed transforms. Ring is segmented SVG arcs with CSS glow. Map and dot matrix are SVG and CSS dots.
- Scroll progress hook: rAF throttled scroll listener, progress equals scrolled distance over section height minus viewport, clamped 0 to 1, state updates only past 0.0005 delta.

## Rebuild 2026-12-23 (deep gap audit)

Audit baseline: 48 original animation systems, replica attempted 22, 5 passable, 17 wrong, 26 missing. Self-assessment after this rebuild: about 34 systems now present in recognisable form, about 14 still wrong or approximate in the ways listed in DIFFERENCES.md, and the rest missing (scroll inertia lag, real playing video in cards, real brand logos, exact pricing figures). Timings and easings remain visual estimates throughout, not frame-measured.

- Heroes: 100vh navy, centre backdrop sheet photo (generated hero-centre.webp, single woman jumping in black coat with blue phone, verified visually), stat top-left with avatar row, copy right with Creator Join the network link, glass notification with avatar top-right of the backdrop cycling 3.4s, REAL PEOPLE bottom-left cap135, REAL white plus REACH blue gradient bottom-right, Try for free blue gradient and Book a call 15 min right above REACH. Cobalt flash intro 900ms, headline char rise stagger 28ms per char. Hero content scrolls away naturally with only a late partial fade, so hero exit never leaves a dead navy viewport; header hides on scroll down and through the exit zone.
- Header: y28 geometry, hides on first downward scroll, stays hidden through the whole hero-exit zone whatever the direction, returns on deliberate scroll up clear of that zone or near the top, solid navy after 82 percent viewport.
- One brief: pin 3.5vh, gradient transition navy to offwhite, YOU BRIEF ONCE huge black heading cap95, char-roll gradient phrases A THOUSAND HUMANS / THEIR OWN VOICE / REACH THAT COMPOUNDS at progress thirds. Three-stage scale morph scrubbed: one card 355x645, eight cards 200x355 staggered, twenty cards 123x215 six columns with edge fade and column drift. Card portraits ken-burns pan to suggest playing video. Cards never enter the left text column, asserted in the overlap audit.
- World map: WebGL points from hand-authored continent coastline polygons, point-in-polygon dot grid 208 by 84, pitch about 9px. Bloom pass (large soft violet points) under sharp cores, per-dot twinkle in the fragment shader, lit markets violet-blue, East and Southeast Asia mid blue, rest dim slate. Pinned 3.2vh, three pan and zoom stops scrubbed (whole map, United States, Europe India Middle East), arc draws from Texas to the glass card across progress 0.3 to 0.62, glass card swaps per stop.
- Ring light: WebGL fragment shader tube, diameter 770 at 1920, stroke 55, dim slate to lit white-blue clockwise from top, exponential bloom and halo falloff. Steps cap85 with per-character fill scrubbed to stage progress, phone 230 wide dark UI, one stage index drives fill, paragraph, phone and arc.
- Grain: WebGL fragment noise overlay, animated at about 15fps, 5.5 percent alpha, full viewport, pointer-events none.
- How it works: centred heading cap140, tab pill with dotted progress fill scrubbed, card 605 centred, side portrait cards parallax opposite directions, review stage three portrait cards with Approve and Reject, live stage halftone dot-column chart drawn on canvas with Day 27 tooltip, counters count up then idle tick.
- Machine: panel 1120 wide, 12px navy border, radius 35, feature buttons row below the panel, halftone dot wipe on view swap.
- Calculator: heading cap95 left, monthly total cap95 right, phone top centre with scroll parallax, sliders bottom 355px each, GET PAID spread letter-spacing and fade scrubbed, digit roll totals, live estimate card cycling.
- Pricing: pinned pan with 3D flip, panels rotateY toward and away from the spine across the pan with perspective and inset spine shading, expand to strip still works.
- Case bento: inset 55, gap 10, hover gradient sweep 300ms, FLIP expand from the clicked tile rect to the full panel.
- Testimonials offset right column 48px word scrub. Marquee about 40px per second edge faded. Interstitial cap145 pinned lines. Creators masonry central 245px cards gap 15 with per-card parallax speeds. Apply heading cap85, stacked folder cards with tab peek. Final BREAK OUT cap300 gradient, crossover panel inset with radius 30. Buttons gradient sweep hover 300ms.

## Aspect and measured geometry correction, 2026-12-23
- Root cause of stretched faces: Portrait used the 5x4 creators contact
  sheet as a background forced to fill each container. It now renders the
  sheet as an img uniformly scaled and cover-cropped per cell, focal point
  centre 42 percent. Global img and video object-fit cover safeguard.
  Bento FLIP scale is uniform. No background-size 100% 100% image stretch
  and no non-uniform scale on image-bearing elements remain. Bar scaleX
  and scaleY animations are non-image UI.
- How Live measured geometry: heading cap56 (65px Anton), tabs 660x44,
  row x294 width1318, chart card 771x677 padding32, Views 3.6M cap62
  (72px), right column 508 with Posts 508x291 and Live 508x366, post
  thumbs 52x78 portrait.
- Bento measured geometry: grid x56 to 1848, 10 columns unit171 gap9,
  two rows 257 total523, face 171x257, case 351x257 (measured 352,
  1px rounding), stat 171x124, heading cap80 (93px).
- Pricing measured geometry: flat cards, no tilt or pan warp. Self
  546x549, full 516x585, card heading cap82 (95px). Phones ratio 0.55,
  tilted only -3deg self and +5deg fan. Expanded 549x758 heading cap99
  (115px, wraps two lines in Anton), spine 127.
