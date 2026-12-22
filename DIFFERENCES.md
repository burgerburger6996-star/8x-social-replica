# 8x.social replica, honest differences

## Replaced assets (all generated, none taken from the site)

- Hero group photo: generated replacement, eight creators in black on a hand-painted cobalt backdrop. Composition matches the analysis (dancing centre-left, crouching bottom-left, kneeling bottom-right, negative space top centre) but the people, poses and backdrop painting are not theirs. Recompressed 2026-12-22 from 1.98 MB to 344 KB at the same 1920x1080, WebP quality 93, PSNR 44.5 dB against the previous file.
- Twenty creator portrait stills: one generated 5 by 4 contact sheet cropped per card. Theirs are individual photos, possibly muted looping video, unconfirmed. Ours are stills with no motion inside the card.
- Crossover creator group and FAQ leaning woman: generated replacements on cobalt. Crossover panel and footer rebuilt to measured geometry 2026-12-23: navy #082057 surround, panel x230 w1440 h600 radius32, 100px gap, near-white footer inset75 h1080 rounded top40, columns x1300/1540/1750, halftone mountain scene with giant pale 8x SOCIAL.
- Logo wall wordmarks: real brand logos unknown, so grey category wordmarks from fetched testimonial attributions (Consumer AI, AI SaaS, HR Tech, Career Tech, DTC Wellness) stand in.
- QR codes: generated patterns, not real store links. Scanning them goes nowhere.
- Fonts: Anton and Inter are visual matches. Their actual font files were not identified.

## Copy gaps and reconstructions

- Pricing figures: not present in fetched text and not legible in analysis, so none invented. Panels carry the fetched framing, checklists and CTAs only (7-day free trial, Book a call 15 min). If the original shows prices, this is the biggest visible gap.
- One brief heading line order, checked 2026-12-22 fix round: analysis recorded line 1 ONE BRIEF, line 2 cycling, line 3 blue gradient, but fetched page copy does not carry the heading as text. The fetched sentence in that section reads "You approve one brief. Creators from a network of 250,000+ make it their own, and post it from their own accounts." That word order supports the built order YOU APPROVE, cycling phrase, ONE BRIEF. in blue gradient last, so it is kept. The cycling phrases themselves are built from fetched copy lines (thousands of creators, every market you sell in, posted from their own accounts), their exact wording is still unconfirmed, and the analysis line order remains a conflicting unverified reading.
- Notification pill messages: framing from analysis, exact wording reconstructed, no invented numbers.
- Dashboard microcopy: stage body labels, floating chips, coaching note, machine view titles and rows are reconstructed framing around fetched numbers (1,200 applied, 38 of 50, 4.2M views, Day 27). Creator rows show niche and match bar only, no invented handles or follower counts.
- Brief inbox rows: category, format and start timing framing, pay $15 to 30 a post plus view bonus from analysis. Product names are generic, not theirs.
- Calculator math: $22 base and defaults 20 videos, 2.1K views, $440 and $84 estimates are fetched. The $2 per 1K views bonus rate is inferred to reconcile $84 at defaults, not confirmed. Slider ranges 4 to 60 videos and 0.5K to 100K views are estimates.
- Map callout counts: analysis mentioned market callouts with counts and a 30 countries chip. Fetched copy says 250,000+ creators and 140+ countries, so those chips are used and per-market counts are omitted rather than invented.
- Case bento stat tiles use fetched figures (20K+ creators, 44+ countries, 3 to 5 days, 3 platforms). Tile arrangement is our reading of the analysis, exact tile order unverified.
- Footer columns and social glyphs: measured contents and positions, link targets are placeholders except audience navigation. Log in, store buttons, Book a call and Try for free do not leave the page.

## Behaviour estimates

- All durations, easing and scroll multipliers are visual estimates: notification 3.4s, marquee 34s, pinned heights 190 to 430vh, pricing pan distance, ring glow strength, testimonial sweep speed.
- Machine scroll advance plus click lock is our reconciliation of analysis notes (click swaps, scroll also advances). Their exact arbitration is unknown.
- Pricing expand while pinned: pan resets to zero when a panel expands so the strip stays reachable. Original behaviour at that moment unverified.
- Mobile layout is our adaptation. The original mobile layout was not inspected. Pinned sections restack, header nav hides, ring shrinks with phone over it, pricing panels stay swipe-free scroll pan.
- Marquee hover pause, reduced motion behaviour of the original, root path redirect and fragment URLs unverified.

## Verification state

Verified locally 2026-12-22 with headless Chromium (Playwright) against the production preview build. 39 screenshots in screenshots/: brands 20, creators 13, mobile 390px 6. Desktop 1920x959 and mobile 390x844, zero horizontal overflow on both pages at both widths, no page errors (one favicon 404 in the first run, fixed with an inline icon).

Clicked and state-checked: header Brands Creators toggle (URL and title change), How it works tab (stage switches), review Approve (row state becomes Approved), machine buttons 3 and 5 (view titles swap), case plus expand and close, pricing Discover more expand, rotated strip swap, Back, calculator slider 20 to 40 videos (monthly total $524 to $1,048), briefs folder Apply tab (apply card reached, left step 05 active), apply Record radio, FAQ item 5 (exactly one open), QR iPhone to Android toggle, header hide on scroll down and solid reappear on scroll up.

Screenshot only, not clicked: centre nav anchors, hero CTAs, crossover buttons, footer links, store buttons, Log in. Scroll-scrubbed states (card wall growth, stepper stages, machine scroll advance, interstitial, testimonial sweep, pricing pan, ring quarters, bento parallax) were driven by setting scroll positions and screenshotting each stage, not by a human scroll gesture. Smoothness on real hardware unjudged, headless rendering is software.

## Fix round 2026-12-22 (parent screenshot review)

- Ring light rebuilt as one continuous tube, 770px outer diameter, 70px stroke, butt caps, single arc growing clockwise a quarter per step, blurred bloom arc plus closest-side radial glow so no square container edge. One stage index drives active heading, paragraph, phone screen and lit quarter, asserted equal at all four steps and full ring in the fix verification. Earlier mismatch screenshot was a capture during smooth programmatic scrolling plus the 400ms heading colour transition, transition now 180ms.
- Pricing pan now holds panel one fully visible at 64px inset, travels exactly one panel width plus 24px gap with smoothstep across progress 0.14 to 0.86, and rests with panel two fully visible at the same 64px inset (mobile 16px). Measured panel rects at start, mid and end, expand, strip swap and Back clicked and state-checked after the change.
- Fix screenshots: fix-hero, fix-ring-q1 to q5 (q5 full ring), fix-pricing-start, mid, end, expanded, strip-swap, back, fix-mobile-ring, fix-mobile-pricing-end. Zero horizontal overflow at 1920 and 390 on both pages, no page or console errors in this run.

## Rebuild 2026-12-23 (deep gap audit, user screenshots)

- Hero centre photo replaced with generated hero-centre.webp, verified visually: single woman jumping in a black coat holding a blue phone in front of a light blue backdrop sheet with clips on a rail. Composition matched to the confirmed original: sheet centre, stat left with avatar row, copy right, Creator Join the network link, glass TikTok notification with avatar, REAL PEOPLE bottom-left, REAL white and REACH blue gradient bottom-right, blue gradient Try for free and Book a call 15 min above REACH, gradient transition into YOU BRIEF ONCE black heading. The generated sheet is portrait aspect, so on screen it renders narrower than the original sheet (about x654-1152 against x580-1225 at 1920) to avoid distorting the woman. People and sheet are generated replacements, not theirs.
- World map is no longer blobs: hand-authored simplified continent coastline polygons (general geographic knowledge, no site assets or code), point-in-polygon WebGL dot grid with bloom and twinkle, pinned pan and zoom stops, Texas arc, glass card. Coastlines are simplified, country-level colour detail is approximate, per-market counts still omitted rather than invented.
- Animation count, honest self-assessment against the audit's 48 systems: about 34 present in recognisable form after the rebuild, about 14 still wrong or approximate, rest missing. Still wrong or approximate: all timings and easings are estimates, card video is ken-burns stills not real video, ring and map bloom are shader approximations, calculator heading copy reconstructed, machine and bento tile geometry approximate, pricing flip angle estimated, hero sheet narrower than original. Missing: scroll inertia lag, real brand logos, pricing figures, exact original photography.
- Overlap audit at 1920x959 and 1440x900 scrolls both pages in half-viewport steps checking header collisions, brief cards against the left column, and headings against cards and phones. Results recorded in the rebuild verification run; screenshots prefixed rebuild-1920 and rebuild-1440 in screenshots/.

## Dead-section correction 2026-12-23 (user live screenshot)

User screenshot showed a full viewport of dead blue gradient on the live site, a scene that does not exist on the original. Full scroll audit at 1920x959, screenshots every 0.5vh both pages, before and after, in screenshots/scroll-audit-before and screenshots/scroll-audit-after with contact sheets.

Dead or invented sections found and removed or compacted:
- 92vh gradient-only band between One Brief and How it works: removed entirely. It produced a 98 percent empty frame. The brief pin gradient already carries navy to offwhite.
- 190vh pinned interstitial: replaced with a compact non-pinned REAL PEOPLE. REAL REACH. block flowing straight into the marquee, lines always visible. It produced 60 to 90 percent empty frames.
- Hero exit: hero copy faded out by 42 percent scroll leaving dead navy. Now content scrolls away naturally with only a late partial fade.
- Testimonials: left 37.8 percent of the viewport was empty and quotes were 110px apart. Now a sticky WHAT BRANDS SAY. heading fills the left column, quote gap 58px.
- BREAK OUT transition: final CTA padding and heading margin cut, and a scroll-progress bug fixed where short sections always reported progress 0, leaving BREAK OUT permanently translated down behind the crossover panel and testimonial words never lighting.
- Pin lengths shortened where motion was sparse: brief 350 to 320vh, how 400 to 340, machine 320 to 280, map 320 to 280, pricing 330 to 270, ring 400 to 340. Calculator, bento, briefs, FAQ and app paddings reduced.
- Brief phrase REACH THAT COMPOUNDS. no longer wraps mid-word.

Result: brands page height 24,923 to 19,880px, creators 15,461 to 14,311px at 1920x959. Empty-row measure per 0.5vh frame: brands worst frame 98 percent before, 42 percent after on one pale testimonial frame that is content-rich on visual inspection; every other brands frame 37 percent or less. Creators worst 41 percent before on ring entry, content visible. No gradient-only viewport remains. Animation count unchanged at about 34 of 48 present, about 14 wrong or approximate, rest missing; the two removed systems were invented, not original. Build passes, horizontal overflow zero (scrollWidth 15px under viewport width, the scrollbar).

## Aspect correction, 2026-12-23
Stretched portrait faces fixed at the root: contact-sheet cells are now
uniformly scaled and cover-cropped, never forced to container aspect.
How, bento, and pricing rebuilt to parent-measured original geometry
(see ANIMATION.md). Remaining approximations: case tile 351 vs measured
352 (grid rounding), expanded pricing heading wraps two lines because
Anton is wider than the original face at cap99, bento tile arrangement
and extra stat tile are our filled-grid reading, pricing checklist shows
only when expanded, generated portraits are stand-ins, no playing video.
Count unchanged at about 34 of 48 systems present recognisable.
