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

- One brief card wall: pinned 430vh scroll scrub. Card i reveals across progress 0.04 + i times 0.038 to 0.16 + i times 0.038, ease-out cubic, opacity, translateY 70px to 0, scale 0.86 to 1. First card starts scale about 1.85 offset toward centre and settles into its slot by progress 0.3. Columns parallax plus or minus 46px across the scrub, outer columns opposite rates. Heading middle line cycles three phrases at progress thirds, masked rise 450ms. Progress dashes fill per phrase.
- Gradient band: 92vh, background gradient 220 percent tall, background position scrubbed 0 to 100 percent with scroll.
- How it works: pinned 420vh, stage equals floor of progress times 4. Tab dotted track fills per stage progress. Stage body crossfade slide up 500ms on stage change, copy rise 450ms. Tab click smooth scrolls to stage centre. Counters: applied 0 to 1,200 and views 0 to 4.2M, ease-out cubic 1.2s and 1.6s when stage becomes active. Area chart line draws stroke dashoffset 1.4s. Split bars grow scaleX 1s. Floating chips bob 3.4s loop offset. Live feed cycles three items every 2.2s. Approve and Reject set row state on click.
- Machine: pinned 320vh, scroll advances five views by progress fifths. Button click swaps immediately and locks scroll advance 6s. Swap has halftone dot wipe overlay 600ms clip left to right fading out, content rise 450ms, bars regrow staggered 60ms. Visited buttons swap sparkle for blue check. Active button white with shadow.
- Interstitial: pinned 190vh, each giant line masked rise 90px, blur 14px to sharp, opacity, scrubbed across progress windows 0.05 to 0.5 and 0.35 to 0.8.
- Logo marquee: linear translateX -50 percent, 34s loop, edge fade masks. Hover pause unverified, not built.
- World map: glowing continent dots pulse opacity 3.2s staggered by index, callouts static pills.
- Testimonials: per quote scroll progress, words light grey-blue to navy across progress 0.05 to 0.8, current word cobalt, 250ms colour transition, inline avatar pill after fourth word.
- Case bento: plus button hover rotates 90deg. Expand panel rises 34px fade 600ms in place below grid, other content pushed down, close collapses. One case open at a time.
- Pricing: pinned 330vh, pan holds panel one fully inset, then translates exactly one panel width plus gap across progress 0.14 to 0.86 smoothstep, resting with panel two fully inset. Expand: panel width transitions 600ms to about 90 percent, sibling compresses to 92px rotated label strip, pan resets to 0 while expanded. Strip click swaps expanded side. Back restores both panels and pan.
- Final CTA: BREAK OUT. translateY 120px to 0, scale 0.92 to 1, gradient background position shifts, scrubbed progress 0 to 0.85.

## Creators

- Ring light: pinned 430vh. One continuous SVG tube (770px outer, 70px stroke, butt caps) lights clockwise a quarter per step from a single arc, blurred bloom arc and closest-side radial glow, no segment seams or square glow edge. One stage index drives heading, paragraph, phone screen and lit quarter. Headings colour transition 180ms, active white with text glow, done pale blue, upcoming muted. Paragraph swaps rise 450ms. Phone screen swaps rise 500ms per stage.
- Calculator: giant GET PAID. horizontal parallax plus or minus 30px, phone vertical parallax plus or minus 35px across section progress. Sliders update totals immediately, monthly and phone totals digit roll 400ms ease-out between values. Live card cycles four states every 2s rise 400ms.
- Creator bento: each card translateY by its own speed factor, minus 58 to plus 56px across section progress, fixed slight rotation per card.
- Briefs stack: folder cards sticky stack with 14px top offset steps, left step highlight equals floor of progress times 5, active step expands its description. Tab click smooth scrolls to that card. Apply radios switch mode, Next advances progress step capped at 5, no submission.
- FAQ: single open accordion, answer max-height 350ms ease, plus rotates 45deg to x and fills white 350ms.
- App QR: iPhone Android toggle swaps QR pattern with rise fade 400ms, pressed state white pill.

## Technique notes

- Signature effects are DOM transforms, opacity, clipping and SVG, matching the analysis finding of no WebGL evidence on this site. Card wall is absolutely positioned DOM cards with scrubbed transforms. Ring is segmented SVG arcs with CSS glow. Map and dot matrix are SVG and CSS dots.
- Scroll progress hook: rAF throttled scroll listener, progress equals scrolled distance over section height minus viewport, clamped 0 to 1, state updates only past 0.0005 delta.
