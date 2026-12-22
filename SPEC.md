# 8x.social replica, spec

Brief terms recorded 2026-12-22: user ordered overnight 1 to 1 replicas of three 8x sites for his component study system (anatomy editor afterwards, building his own design taste). Defaults approved: linked page plus main toggle pages, no blog, legal, login or checkout. Clean replica plus component and animation inventory. Build from what the original visibly does and our measurements. No source, shader or asset files viewed or copied. Missing assets get referenced replacements, named in DIFFERENCES.md. No invented pricing figures, people or numbers. This build is local only in this round: no deploy, no GitHub, no Vercel.

Source material: cloud browser analysis 2026-12-22 23:16 to 23:22 PKT at 1920x959 (`~/workspace/8x-overnight/8x-social-analysis.md`), plus exact visible copy fetched with browser.open on /for-brands and /for-creators the same night. Where the two disagree, fetched copy wins (see DIFFERENCES.md).

## Routes

- `/for-brands` default, `/for-creators`. Header segmented toggle navigates between them (pushState, no reload). Root path shows brands. Centre nav scrolls within the page: brands How it works, Network, Pricing; creators How it works, Earnings, Stories.
- Header fixed 84px, transparent over hero, hides on scroll down past 160px, reappears on scroll up, solid navy #04173D after 82 percent of viewport height, 300ms translate.
- Crossover panel x230 w1440 h600 radius32 on navy #082057, 100px navy gap, near-white #fbfcff footer inset75 h1080 rounded top40 over navy, logo x132, tagline, Instagram/TikTok/LinkedIn glyphs, Brands/Creators/Company columns x1300/1540/1750, divider, copyright 2026 8x Social Inc. with period, legal right, 660px halftone mountain scene, giant pale 8x SOCIAL cap340 x195-1705.

## Layout, type, colour (measured estimates from analysis)

- Content max about 1400px, side margins up to 260px, dashboard 1120px, bento and pricing near full bleed with 64px insets, testimonials column about 1100px. Section padding 120 to 200px, pinned sections 3 to 5 viewport heights, gaps 12 to 24px, radii pills 999, cards 18 to 24, panels 28 to 36.
- Display heavy condensed grotesque caps, tight leading 0.92 to 1.0: hero 150 to 170px, interstitial and final 150 to 230px, headings 72 to 88px, stats 40 to 64px. Built with Anton as the visual match. Body Inter-like 17 to 20px, UI 14 to 16px, micro 12 to 13px. Built with Inter. Font identity unverified.
- Palette: navy #04173D, section navy #071A45, deep #050F2E, cobalt #1647E8 to #2456F0 (built #1B4CE0), bright #3D7BFF, sky #7FB0FF, pale #EAF0FF and #EEF3FF, offwhite #F7F9FF, ink #0A1633, muted #5B6FA6, green #22C55E, red #EF4444, grey logos #9AA3B2. Heading gradient cobalt to sky, grain overlay whole site at low opacity.

## Brands page inventory (component names for anatomy study)

1. Hero: full viewport cobalt creator group photo, centred condensed headline REAL PEOPLE. REAL REACH., bottom left 250,000+ stat, paragraph, Try for free and Book a call pills, bottom right Creator? cross link, top right dark notification pill cycling TikTok, Instagram, comments, YouTube messages every 3.4s.
2. One brief card wall: pinned navy section 430vh, sticky left heading with cycling middle line (three phrases), paragraph, Start campaign, progress dashes. Right wall of twenty 9:16 portrait cards in four staggered columns, grows from one large card, column parallax, format caption chips (Demo, Tutorial, Testimonial, Hook).
3. Gradient wipe band: navy to cobalt to pale to offwhite, scroll tied background position.
4. How it works stepper: pinned 420vh, four tabs 01 Brief, 02 Creators, 03 Review, 04 Live with dotted progress tracks, tab click smooth scrolls to stage. Centre dashboard swaps stage bodies: brief form with chips and Publish brief, creators applied counter 1,200 with dot matrix and six niche match rows, review queue with working Approve and Reject and 38 of 50 progress, live views counter to 4.2M with drawing area chart, Day 27 tooltip, platform split bars, cycling live feed.
5. The machine: pinned 320vh, heading from fetched copy, five sparkle pill buttons (Tracking performance, Sourcing creators, Cutting underperformers, Onboarding replacements, Briefing the next round), app window with navy sidebar, stat cards, bar chart, rows. Click swaps view with halftone dot wipe, visited buttons get blue check, scroll also advances views, click locks scroll advance for 6s.
6. Interstitial: pinned giant REAL PEOPLE. REAL REACH., masked rise, blur to sharp, scrubbed.
7. Logo marquee: label Brands already posting with 8x, grey wordmarks marquee left 34s loop, edge fade masks. Wordmarks are category names from fetched testimonial attributions, real logos unknown.
8. Dotted world map panel: navy inset panel, SVG dot continents, North America, Europe, parts of Asia and Australia glowing, callouts United States, Europe, India and the Middle East, heading and stat chips 250,000+ creators, 140+ countries.
9. Testimonials: three fetched quotes, word colour sweep scrubbed grey-blue to navy with current word cobalt, inline avatar pill mid sentence.
10. Case bento: near full bleed grid, cobalt and white stat tiles (20K+ creators, 3 to 5 days to first videos, 3 platforms), portrait tiles, logo tile, phone tile, dotted chart tile. Plus button expands full width navy case panel in place with headline, quote, bullets, portrait, close. Content from fetched case quotes.
11. Pricing: pinned 330vh horizontal pan of two 86vw panels, white YOU RUN IT. Self Service and navy OR WE DO. Full Service, tilted and fanned phones, dotted check badge. Discover more expands panel to about 90 percent, other compresses to rotated label strip, strip click swaps, Back returns. Checklists and CTAs from fetched copy. No price figures anywhere, they were not legible in fetched text.
12. Final CTA: stat pills, fetched copy line, Try for free, enormous BREAK OUT. rising with gradient shift, bottom cropped.
13. Creator crossover banner, footer.

## Creators page inventory

1. Hero mirrored: YOU POST. WE PAY., same photo, Apply as a creator and See what you could earn, Brand? cross link, creator notification pill cycling approved, bonus, coach, inbox.
2. Ring light steps: pinned navy 430vh, left four condensed headings APPLY. PICK A BRIEF. MAKE IT. GET PAID., inactive muted, active white with glow, paragraph swaps per stage, Apply pill. Right SVG ring light about 770px diameter, 62px stroke, lights four clockwise quarters synced to scroll, layered glow, phone centre with four swapping screens (application upload, briefs inbox, filming hook tip, earnings).
3. Earnings calculator: pale section, giant GET PAID. behind, hand phone earnings app with parallax, sliders Videos a month 4 to 60 default 20 and Average views a video default 2.1K, live cards cycling every 2s, monthly total digit roll 400ms, footnotes weekly Stripe, PayPal, bank, crypto, 30 countries, illustrative. Math from fetched figures: $22 base per video, view bonus $2 per 1K views per video, so defaults read $440 base, $84 bonus.
4. What creators are building bento: navy section, sixteen floating cards with different parallax speeds and slight rotations, stat cards NO MEETINGS., 30 MIN A DAY., NO MINIMUM FOLLOWERS., PAID WEEKLY., 250K+ creators, 25,978 videos posted, $20,000 a month, THREE TO FIVE AT ONCE, story cards Vane Spain, Julie United States, Kyle Germany with fetched text, photo cards.
5. Briefs folder stack: left numbered steps 01 to 05 highlight synced to scroll, right sticky folder tab cards AI apps, Careers, Wellness, Everyday, Apply. Category inbox rows with product format, tag, start timing, $15 to 30 a post plus view bonus. Apply card five step progress Video, About you, Creator, Interests, How you heard, Upload, Record, Link radios, dashed dropzone MP4, MOV, WebM 200 MB, note, Next advances step only, never submits. Tab click scrolls and syncs.
6. FAQ: heading YOUR QUERIES, ANSWERED., eyebrow FAQ 8 questions, cobalt panel with cut-out woman left, eight accordions exact fetched questions and answers, single open, plus rotates to x and fills white, 350ms height.
7. App download: pale inset panel, READY TO TURN YOUR CONTENT INTO CASH?, QR card, iPhone and Android toggle swaps QR pattern, store buttons, phone with Earnings $1,284.50 and chart, floating blurred shapes.
8. Brand crossover banner, footer.

## Stack

Vite and React, no router library, pathname routing with pushState. Scroll scrub via rAF throttled scroll listener computing section progress. Ring light and world map are SVG. Dot matrix, dot wipe, grain are CSS. Portraits are crops of one generated contact sheet. Fonts Anton and Inter from Google Fonts.

## Assets (all generated replacements, in public/generated)

- hero.webp: eight creators in black, cobalt painted backdrop, dancing centre-left, crouching bottom-left, kneeling bottom-right, negative space top centre. Used both heroes.
- creators-sheet.webp: 5 by 4 contact sheet of twenty selfie creator stills, cropped per card by background position. Used card wall, dashboards, bento, briefs, avatars.
- crossover-creators.webp: generated creator group on seamless blue, no floor, crossover banners.
- faq-woman.webp: woman in black leaning, cobalt backdrop, FAQ panel.
