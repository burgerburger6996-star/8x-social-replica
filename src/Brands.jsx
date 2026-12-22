import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Portrait, Avatar, Reveal, Plane, Calendar, Check, Sparkle, Play, CharRoll,
  useScrollProgress, useCycle, useCounter, clamp01, seg, easeOut, scrollToId,
} from './shared.jsx';

const FORMATS = ['Demo', 'Tutorial', 'Testimonial', 'Hook'];

/* ---------- One brief card wall (pinned, 3-stage scale morph) ---------- */

// Audit geometry at 1920x959, pin 3.5vh: stage1 one card 355x645
// x1155-1510 y155-800; stage2 eight cards 200x355 staggered 70px; stage3
// twenty cards 123x215, 6 cols, gap10, x1050-1830, edge fade, column drift.
// Layouts below are % of the pin so 1440 holds the same composition.
const PHRASES = ['A THOUSAND HUMANS.', 'THEIR OWN VOICE.', 'REACH THAT COMPOUNDS.'];

function briefLayout(i, stage) {
  if (stage === 0) return { x: 60.2, y: 16.2, w: 18.5, h: 67.3 };
  if (stage === 1) {
    const col = i % 4; const row = Math.floor(i / 4);
    return { x: 53.5 + col * 11.4, y: 13 + row * 40 + (col % 2) * 7.3, w: 10.4, h: 37 };
  }
  const col = i % 6; const row = Math.floor(i / 6);
  return { x: 54.7 + col * 6.95, y: 7 + row * 24.5 + (col % 2) * 3.2, w: 6.4, h: 22.4 };
}

const lerp = (a, b, t) => a + (b - a) * t;

function OneBrief() {
  const ref = useRef(null);
  const p = useScrollProgress(ref);
  const phrase = Math.min(2, Math.floor(p * 3));
  const cards = useMemo(() => Array.from({ length: 20 }, (_, i) => i), []);
  // Stage morphs: 0.04-0.36 single to eight, 0.52-0.86 eight to twenty.
  const t1 = easeOut(seg(p, 0.04, 0.36));
  const t2 = easeOut(seg(p, 0.52, 0.86));
  return (
    <section className="pin-wrap brief-wrap" ref={ref}>
      <div className="pin brief-pin">
        <div className="brief-left">
          <p className="eyebrow">One brief</p>
          <h2 className="brief-heading">
            <span>YOU BRIEF ONCE.</span>
            <CharRoll key={phrase} text={PHRASES[phrase]} className="brief-phrase grad-text" />
          </h2>
          <p className="brief-para">
            You approve one brief. Creators from a network of 250,000+ make it their own,
            and post it from their own accounts.
          </p>
          <button className="btn btn-blue" onClick={() => scrollToId('pricing')}>
            <span className="btn-icon light"><Plane size={15} /></span>Start campaign
          </button>
          <div className="brief-dots" aria-hidden="true">
            {PHRASES.map((_, i) => <span key={i} className={i === phrase ? 'on' : ''} />)}
          </div>
        </div>
        <div className="brief-wall" aria-hidden="true">
          {cards.map((i) => {
            const a = briefLayout(i, 0); const b = briefLayout(i, 1); const c = briefLayout(i, 2);
            const mid = { x: lerp(a.x, b.x, t1), y: lerp(a.y, b.y, t1), w: lerp(a.w, b.w, t1), h: lerp(a.h, b.h, t1) };
            const box = { x: lerp(mid.x, c.x, t2), y: lerp(mid.y, c.y, t2), w: lerp(mid.w, c.w, t2), h: lerp(mid.h, c.h, t2) };
            const appear = i === 0 ? 1 : i < 8 ? seg(t1, 0.15 + i * 0.08, 0.55 + i * 0.08) : seg(t2, (i - 8) * 0.05, 0.45 + (i - 8) * 0.05);
            const drift = t2 * ((i % 6) - 2.5) * (p - 0.7) * 26;
            return (
              <div
                key={i}
                className="brief-card"
                style={{
                  left: `${box.x}%`, top: `${box.y}%`, width: `${box.w}%`, height: `${box.h}%`,
                  opacity: appear,
                  transform: `translateY(${drift + (1 - appear) * 46}px) scale(${0.82 + 0.18 * appear})`,
                  zIndex: i === 0 ? 30 : 10 + Math.floor(i / 6),
                }}
              >
                <Portrait i={i} className="fill brief-video" style={{ animationDelay: `${(i % 7) * 0.9}s` }} />
                <span className="brief-card-cap"><Play size={11} />{FORMATS[i % 4]}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- How it works stepper (pinned) ---------- */

const STAGES = [
  { n: '01', name: 'Brief', text: "Tell us the product, the markets and the platforms. That's the whole brief." },
  { n: '02', name: 'Creators', text: "Creators who fit it apply, from 250,000+ in 140+ countries. You choose who's in." },
  { n: '03', name: 'Review', text: 'Every video is reviewed against your brief before it goes out. Every day.' },
  { n: '04', name: 'Live', text: 'It posts from their own accounts, every day. You see every view the moment it lands.' },
];

function StageBrief() {
  return (
    <div className="stage-body">
      <div className="form-row"><label>Product</label><div className="form-field">Your product, in one line</div></div>
      <div className="form-row"><label>Markets</label><div className="chip-row">{['United States', 'Europe', 'India', 'Middle East'].map((c) => <span key={c} className="chip on">{c}</span>)}</div></div>
      <div className="form-row"><label>Platforms</label><div className="chip-row">{['TikTok', 'Instagram', 'YouTube'].map((c) => <span key={c} className="chip on">{c}</span>)}</div></div>
      <div className="form-row"><label>Goal</label><div className="chip-row">{['Views', 'Signups', 'Sales'].map((c, i) => <span key={c} className={`chip ${i === 0 ? 'on' : ''}`}>{c}</span>)}</div></div>
      <button className="btn btn-blue">Publish brief</button>
      <span className="float-chip fc1">Brief approved</span>
      <span className="float-chip fc2">Creators notified</span>
    </div>
  );
}

function StageCreators({ active }) {
  const applied = useCounter(1200, active);
  const niches = ['Beauty', 'AI apps', 'Wellness', 'Careers', 'Fitness', 'Everyday'];
  return (
    <div className="stage-body">
      <div className="stage-stat"><strong>{Math.round(applied).toLocaleString()}</strong><span>applied to this brief</span></div>
      <div className="dot-matrix" aria-hidden="true">
        {Array.from({ length: 96 }, (_, i) => <span key={i} className={(i * 7) % 5 < 2 ? 'on' : ''} />)}
      </div>
      <div className="creator-rows">
        {niches.map((n, i) => (
          <div className="creator-row" key={n}>
            <Avatar i={i * 3 + 1} size={34} />
            <span className="creator-niche">{n}</span>
            <span className="match-bar"><i style={{ width: `${92 - i * 7}%` }} /></span>
            <span className="match-label">Match</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StageReview() {
  const [decisions, setDecisions] = useState({});
  return (
    <div className="stage-body">
      <div className="review-progress"><span>Reviewed today</span><strong>38 of 50</strong></div>
      <div className="progress-track"><i style={{ width: '76%' }} /></div>
      <div className="review-cards">
        {[4, 9, 14].map((idx, r) => (
          <div className="review-card" key={idx}>
            <Portrait i={idx} className="review-card-img brief-video" style={{ animationDelay: `${r * 1.3}s` }} />
            <span className="brief-card-cap"><Play size={11} />Video {r + 1}</span>
            <span className="review-state">{decisions[r] || 'Waiting for review'}</span>
            <div className="review-actions">
              <button className="mini-btn approve" onClick={() => setDecisions((d) => ({ ...d, [r]: 'Approved' }))}>Approve</button>
              <button className="mini-btn reject" onClick={() => setDecisions((d) => ({ ...d, [r]: 'Sent back' }))}>Reject</button>
            </div>
          </div>
        ))}
      </div>
      <p className="coach-note">Coaching note: sharpen the hook in the first two seconds, then show the product.</p>
    </div>
  );
}

function HalftoneChart({ active }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(2, devicePixelRatio || 1);
    const W = 707; const H = 470;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.scale(dpr, dpr);
    const cols = 42; const rows = 24;
    const heights = Array.from({ length: cols }, (_, i) => 0.16 + 0.78 * Math.pow(i / (cols - 1), 1.55) + Math.sin(i * 1.7) * 0.045);
    let raf = 0; const start = performance.now();
    const tick = () => {
      const t = active ? Math.min(1, (performance.now() - start) / 1300) : 0;
      ctx.clearRect(0, 0, W, H);
      for (let c = 0; c < cols; c += 1) {
        const grow = Math.min(1, Math.max(0, t * 1.5 - c / cols * 0.5));
        const litRows = Math.round(heights[c] * rows * grow);
        for (let r = 0; r < rows; r += 1) {
          const x = 12 + c * ((W - 24) / (cols - 1));
          const y = H - 12 - r * ((H - 30) / (rows - 1));
          const on = r < litRows;
          ctx.beginPath();
          ctx.arc(x, y, on ? 4.2 : 2.6, 0, Math.PI * 2);
          ctx.fillStyle = on ? (r > rows * 0.72 ? '#7fb0ff' : '#2456f0') : '#d7e2fb';
          ctx.fill();
        }
      }
      if (t < 1) raf = setTimeout(tick, 32);
    };
    tick();
    return () => clearTimeout(raf);
  }, [active]);
  return <canvas ref={ref} className="halftone-chart" aria-hidden="true" />;
}

function StageLive({ active }) {
  const views = useCounter(3.6, active, 1600);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!active) return undefined;
    const t = setInterval(() => setTick((v) => v + 1), 1400);
    return () => clearInterval(t);
  }, [active]);
  const total = (views + tick * 0.01).toFixed(2);
  return (
    <div className="stage-body stage-live">
      <div className="views-head">
        <span className="views-label">Views</span>
        <strong>{total}M</strong>
        <span className="views-sub">and counting</span>
      </div>
      <div className="chart-wrap">
        <HalftoneChart active={active} />
        <span className="chart-tip">Day 27 · {total}M</span>
      </div>
    </div>
  );
}

/* Right column of the How row: Posts 508x291 over Live 508x366. */
function HowRight() {
  const [feed] = useCycle(3, 2200);
  const feedItems = ['New post live on TikTok', 'Comments coming in on Instagram', 'Another video posted on YouTube'];
  const posts = [[7, 'Demo', 'Posted today'], [12, 'Hook', 'Live now'], [3, 'Testimonial', 'In review']];
  return (
    <div className="how-right">
      <div className="how-posts">
        <h3>Posts</h3>
        <div className="how-post-grid">
          {posts.map(([idx, label, state]) => (
            <div className="how-post-cell" key={label}>
              <Portrait i={idx} className="how-thumb" />
              <strong>{label}</strong><span>{state}</span>
            </div>
          ))}
        </div>
        <p className="how-posts-note">New videos from real creators, posting every day.</p>
      </div>
      <div className="how-live-card">
        <h3>Live</h3>
        <div className="split-bars">
          {[['TikTok', 72], ['Instagram', 54], ['YouTube', 38]].map(([n, w]) => (
            <div className="split-row" key={n}><span>{n}</span><span className="split-track"><i style={{ width: `${w}%` }} /></span></div>
          ))}
        </div>
        <p className="live-feed" key={feed}><span className="notif-dot" />{feedItems[feed]}</p>
        <p className="how-live-note">It posts from their own accounts, every day. You see every view the moment it lands.</p>
      </div>
    </div>
  );
}

function HowItWorks() {
  const ref = useRef(null);
  const p = useScrollProgress(ref);
  const stage = Math.min(3, Math.floor(p * 4));
  const goStage = (i) => {
    const el = ref.current; if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.offsetTop + (total * (i + 0.5)) / 4, behavior: 'smooth' });
  };
  const bodies = [<StageBrief key="b" />, <StageCreators key="c" active={stage === 1} />, <StageReview key="r" />, <StageLive key="l" active={stage === 3} />];
  return (
    <section className="pin-wrap how-wrap" ref={ref} id="how-it-works">
      <div className="pin how-pin">
        <div className="how-head">
          <h2>HOW IT <span className="grad-text">WORKS.</span></h2>
        </div>
        <div className="how-tabs" role="tablist" aria-label="How it works stages">
          {STAGES.map((s, i) => (
            <button key={s.n} role="tab" aria-selected={stage === i} className={stage === i ? 'active' : ''} onClick={() => goStage(i)}>
              <span className="how-tab-n">{s.n}</span>{s.name}
              <span className="how-tab-track"><i style={{ width: `${clamp01(p * 4 - i) * 100}%` }} /></span>
            </button>
          ))}
        </div>
        <div className="how-main">
          <div className="how-center">
            <div className="dashboard" key={`d${stage}`}>{bodies[stage]}</div>
            <HowRight />
          </div>
          <p className="how-caption" key={`c${stage}`}>
            <span className="how-copy-n">{STAGES[stage].n}</span>
            <strong>{STAGES[stage].name}.</strong> {STAGES[stage].text}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- The machine dashboard ---------- */

const MACHINE_VIEWS = [
  { label: 'Tracking performance', title: 'Performance, tracked live', stats: [['4.2M', 'views this campaign'], ['25,978', 'videos posted by the network'], ['140+', 'countries posting']], rows: ['Views by platform', 'Best performing hooks', 'Cost per view by market'] },
  { label: 'Sourcing creators', title: 'Creators, sourced for the brief', stats: [['250,000+', 'creators in the network'], ['1,200', 'applied to the last brief'], ['140+', 'countries covered']], rows: ['New applicants today', 'Matched by niche and market', 'Ready to post this week'] },
  { label: 'Cutting underperformers', title: 'Underperformers, cut early', stats: [['38 of 50', 'videos reviewed today'], ['3', 'platforms tracked'], ['Daily', 'review against the brief']], rows: ['Below the view threshold', 'Hook not landing', 'Sent back with coaching'] },
  { label: 'Onboarding replacements', title: 'Replacements, onboarded fast', stats: [['3–5 days', 'to first videos'], ['250,000+', 'creators to draw from'], ['44+', 'countries in one campaign']], rows: ['Replacement creators briefed', 'First videos in review', 'Accounts set up per campaign'] },
  { label: 'Briefing the next round', title: 'The next round, briefed', stats: [['One brief', 'approved by you'], ['20K+', 'creators in 44+ countries'], ['Every day', 'new videos posting']], rows: ['Winning hooks carried forward', 'New angles to test', 'Markets to expand into'] },
];

function Machine() {
  const ref = useRef(null);
  const p = useScrollProgress(ref);
  const scrollStage = Math.min(4, Math.floor(p * 5));
  const [clicked, setClicked] = useState(null);
  const [visited, setVisited] = useState(() => new Set([0]));
  const lockUntil = useRef(0);
  const active = clicked !== null && Date.now() < lockUntil.current ? clicked : scrollStage;
  useEffect(() => { setVisited((v) => new Set(v).add(active)); }, [active]);
  const view = MACHINE_VIEWS[active];
  const pick = (i) => { setClicked(i); lockUntil.current = Date.now() + 6000; };
  return (
    <section className="pin-wrap machine-wrap" ref={ref}>
      <div className="pin machine-pin">
        <p className="eyebrow">Figures from a sample campaign</p>
        <h2 className="machine-heading">8x runs the whole system. <span className="grad-text">You get the output without the internal team.</span></h2>
        <div className="app-window">
          <aside className="app-sidebar">
            <p className="app-logo">8x SOCIAL</p>
            {['Overview', 'Creators', 'Posts and feed', 'Team', 'Content plan', 'Settings'].map((s, i) => (
              <span key={s} className={i === 0 ? 'on' : ''}>{s}</span>
            ))}
          </aside>
          <div className="app-main" key={active}>
            <div className="dot-wipe" aria-hidden="true" />
            <h3>{view.title}</h3>
            <div className="app-stats">
              {view.stats.map(([n, l]) => (
                <div className="app-stat" key={l}><strong>{n}</strong><span>{l}</span></div>
              ))}
            </div>
            <div className="app-bars" aria-hidden="true">
              {[38, 52, 44, 66, 58, 78, 70, 92].map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${i * 60}ms` }} />)}
            </div>
            <div className="app-rows">
              {view.rows.map((r, i) => (
                <div className="app-row" key={r}><Avatar i={active * 3 + i} size={30} /><span>{r}</span><span className="app-row-tag">Live</span></div>
              ))}
            </div>
          </div>
        </div>
        <div className="machine-buttons">
          {MACHINE_VIEWS.map((v, i) => (
            <button key={v.label} className={`machine-btn ${active === i ? 'active' : ''}`} onClick={() => pick(i)} aria-pressed={active === i}>
              {visited.has(i) && active !== i ? <span className="visited-check"><Check size={11} /></span> : <Sparkle size={13} />}
              {v.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- interstitial ---------- */

function Interstitial() {
  return (
    <section className="interstitial" aria-hidden="true">
      <Reveal><p>REAL PEOPLE.</p></Reveal>
      <Reveal delay={120}><p className="grad-text">REAL REACH.</p></Reveal>
    </section>
  );
}

/* ---------- logo marquee + world map ---------- */

const LOGOS = ['Consumer AI', 'AI SaaS', 'HR Tech', 'Career Tech', 'DTC Wellness', 'Consumer AI', 'AI SaaS', 'HR Tech'];

function LogoMarquee() {
  return (
    <section className="logo-wall">
      <p className="eyebrow center">Brands already posting with 8x</p>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...LOGOS, ...LOGOS].map((l, i) => <span key={i}>{l}</span>)}
        </div>
      </div>
    </section>
  );
}

// Simplified continent coastline polygons in [lon, lat], hand-authored from
// general geographic knowledge (public-domain style coastlines, no site assets
// or code copied). A dot grid is tested point-in-polygon against these, so
// North and South America, Europe, Africa, Asia and Australia read as
// themselves. Region tags decide which dots glow.
const LAND = [
  ['na', [[-168,66],[-160,71],[-145,70],[-132,69],[-120,69],[-108,68],[-97,69],[-94,66],[-93,60],[-92,53],[-86,51],[-80,54],[-79,61],[-74,60],[-68,55],[-64,50],[-60,46],[-66,44],[-69,42],[-73,40],[-75,36],[-79,33],[-81,27],[-82,30],[-86,30],[-90,29],[-94,29],[-97,26],[-97,22],[-95,19],[-91,19],[-90,21],[-87,21],[-88,16],[-84,12],[-80,9],[-83,15],[-87,13],[-92,15],[-96,16],[-101,18],[-105,20],[-108,23],[-110,24],[-113,29],[-117,33],[-121,36],[-124,42],[-124,47],[-129,52],[-134,57],[-144,60],[-152,58],[-158,55],[-163,59],[-167,61]]],
  ['dim', [[-45,60],[-41,64],[-48,69],[-54,70],[-57,75],[-50,80],[-34,82],[-21,76],[-20,70],[-28,66],[-38,61]]], // Greenland
  ['dim', [[-79,9],[-74,11],[-69,12],[-63,10],[-59,8],[-52,5],[-50,0],[-44,-3],[-35,-8],[-37,-13],[-39,-18],[-40,-22],[-46,-25],[-51,-31],[-56,-36],[-61,-39],[-64,-41],[-65,-45],[-67,-50],[-68,-54],[-71,-54],[-73,-48],[-73,-41],[-71,-33],[-70,-25],[-70,-19],[-74,-15],[-77,-11],[-80,-5],[-80,1],[-77,4],[-77,7]]], // South America
  ['eurasia', [[-10,36],[-9,43],[-2,44],[-1,46],[-5,48],[-1,50],[2,51],[5,53],[8,55],[8,57],[11,59],[5,59],[5,61],[11,65],[15,68],[20,70],[28,71],[35,69],[45,68],[55,69],[66,69],[75,72],[85,73],[95,76],[105,77],[113,73],[121,73],[130,72],[140,72],[150,70],[160,70],[170,67],[178,65],[172,61],[163,60],[159,53],[156,51],[149,59],[143,55],[141,47],[140,40],[136,35],[130,33],[126,34],[122,31],[121,26],[115,23],[109,16],[109,12],[105,9],[101,6],[99,9],[97,15],[93,17],[91,22],[87,21],[84,18],[80,14],[77,8],[75,13],[72,20],[68,23],[65,25],[60,25],[57,27],[52,26],[50,29],[48,30],[50,25],[55,24],[59,22],[56,18],[53,16],[46,13],[43,12],[40,20],[36,27],[34,31],[36,36],[31,36],[27,37],[27,41],[23,36],[22,38],[20,41],[19,42],[18,40],[16,38],[16,40],[14,42],[12,44],[10,44],[7,44],[3,43],[0,40],[-2,37],[-6,36]]],
  ['eu', [[-5,50],[-3,53],[-5,55],[-4,58],[-2,58],[0,54],[1,51]]], // Britain
  ['eu', [[-10,52],[-6,52],[-6,55],[-9,55]]], // Ireland
  ['eu', [[-22,64],[-15,64],[-14,66],[-20,66]]], // Iceland
  ['dim', [[-6,35],[-10,31],[-15,25],[-17,16],[-14,9],[-9,5],[-2,5],[5,4],[9,-1],[12,-8],[13,-15],[12,-19],[14,-24],[17,-32],[19,-34],[26,-34],[31,-29],[35,-24],[35,-18],[40,-12],[40,-5],[46,0],[51,10],[48,11],[43,12],[40,15],[38,20],[35,24],[33,28],[32,31],[22,33],[12,34],[10,37],[0,36]]], // Africa
  ['dim', [[44,-13],[49,-14],[50,-19],[47,-24],[45,-25],[44,-20],[43,-16]]], // Madagascar
  ['asia', [[95,5],[99,2],[103,-2],[106,-6],[103,-4],[98,2]]], // Sumatra
  ['asia', [[109,1],[113,4],[117,6],[119,1],[117,-3],[111,-3]]], // Borneo
  ['asia', [[131,-1],[137,-2],[142,-3],[147,-6],[150,-9],[147,-9],[142,-8],[136,-7],[132,-4]]], // New Guinea
  ['asia', [[106,-6],[112,-7],[114,-8],[108,-8]]], // Java
  ['asia', [[119,0],[122,1],[121,-3],[120,-5],[119,-2]]], // Sulawesi
  ['asia', [[120,18],[122,17],[122,13],[121,10],[120,13]]], // Philippines
  ['asia', [[130,31],[133,34],[137,35],[140,36],[141,40],[142,44],[140,44],[139,38],[135,34],[131,33]]], // Japan
  ['au', [[113,-22],[114,-28],[115,-34],[119,-35],[125,-33],[130,-32],[134,-33],[136,-35],[138,-36],[140,-38],[145,-38],[150,-37],[153,-32],[153,-27],[151,-24],[149,-20],[146,-19],[144,-15],[142,-11],[141,-13],[141,-17],[137,-16],[135,-12],[132,-11],[130,-13],[126,-14],[122,-17],[118,-20],[114,-21]]], // Australia
  ['au', [[167,-45],[171,-42],[174,-39],[176,-38],[178,-37],[175,-37],[173,-40],[169,-46]]], // New Zealand
];

function inPoly(lon, lat, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i, i += 1) {
    const [xi, yi] = poly[i]; const [xj, yj] = poly[j];
    if ((yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

// Lit markets glow violet-blue: North America, Europe, Middle East and India,
// East and Southeast Asia, Australia. The rest of the landmass stays dim slate.
function dotClass(region, lon, lat) {
  if (region === 'na' || region === 'eu' || region === 'au') return 'dot-glow';
  if (region === 'eurasia') {
    if (lon < 32 && lat > 35) return 'dot-glow'; // Europe
    if (lon >= 34 && lon <= 92 && lat >= 7 && lat <= 42) return 'dot-glow'; // Middle East + India
    if (lon > 92 && lat < 46) return 'dot-mid'; // East / SE Asia
    return 'dot-dim';
  }
  if (region === 'asia') return 'dot-mid';
  return 'dot-dim';
}

const MAP_COLS = 320;
const MAP_ROWS = 130;
const DOT_RGB = {
  'dot-glow': [0.66, 0.55, 1.0],
  'dot-mid': [0.42, 0.58, 1.0],
  'dot-dim': [0.24, 0.35, 0.62],
};
// Map coordinates are [lon, lat] converted to the dot-grid space used by
// mapDots: x 0..1 is lon -180..180, y 0..1 is lat 84..-62. Each stop centres
// its named market left of the glass card, and the arc starts on that market.
const lonLat = (lon, lat) => [(lon + 180) / 360, (84 - lat) / 146];
const MAP_STOPS = [
  {
    title: 'United States',
    body: 'Creators posting daily across the US, reviewed against your brief before anything goes live.',
    center: lonLat(-98, 40), anchor: lonLat(-97, 32), zoom: 2.35,
  },
  {
    title: 'Germany',
    body: 'Local creators posting in German, reviewed against the same brief before anything goes live.',
    center: lonLat(10, 51), anchor: lonLat(13.4, 52.5), zoom: 2.7,
  },
  {
    title: 'India',
    body: 'The same brief, localised for India, with one consistent content standard.',
    center: lonLat(78, 22), anchor: lonLat(77.2, 28.6), zoom: 2.7,
  },
];

function mapDots() {
  const out = [];
  for (let r = 0; r < MAP_ROWS; r += 1) {
    const lat = 84 - (r / (MAP_ROWS - 1)) * 146;
    for (let c = 0; c < MAP_COLS; c += 1) {
      const lon = -180 + ((c + (r % 2) * 0.5) / MAP_COLS) * 360;
      for (const [region, poly] of LAND) {
        if (inPoly(lon, lat, poly)) {
          const cls = dotClass(region, lon, lat);
          out.push({
            x: (c + (r % 2) * 0.5) / MAP_COLS, y: r / (MAP_ROWS - 1),
            rgb: DOT_RGB[cls], glow: cls === 'dot-glow' ? 1 : cls === 'dot-mid' ? 0.45 : 0,
            phase: ((c * 31 + r * 17) % 628) / 100,
          });
          break;
        }
      }
    }
  }
  return out;
}

function WorldMap() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const p = useScrollProgress(wrapRef);
  const dots = useMemo(mapDots, []);
  // Hold each market, then pan/zoom to the next. The card label switches at
  // the midpoint of a pan, so at every hold the label, centred continent and
  // arc start all name the same market: US, then Germany, then India.
  const mixStop = (a, b, t) => ({
    center: [lerp(a.center[0], b.center[0], t), lerp(a.center[1], b.center[1], t)],
    anchor: [lerp(a.anchor[0], b.anchor[0], t), lerp(a.anchor[1], b.anchor[1], t)],
    zoom: lerp(a.zoom, b.zoom, t),
  });
  let stop = 0; let view = MAP_STOPS[0]; let arc = seg(p, 0.01, 0.09);
  if (p >= 0.2 && p < 0.4) {
    const t = easeOut(seg(p, 0.2, 0.4));
    view = mixStop(MAP_STOPS[0], MAP_STOPS[1], t); stop = t < 0.5 ? 0 : 1; arc = 1;
  } else if (p >= 0.4 && p < 0.6) {
    view = MAP_STOPS[1]; stop = 1; arc = seg(p, 0.41, 0.49);
  } else if (p >= 0.6 && p < 0.8) {
    const t = easeOut(seg(p, 0.6, 0.8));
    view = mixStop(MAP_STOPS[1], MAP_STOPS[2], t); stop = t < 0.5 ? 1 : 2; arc = 1;
  } else if (p >= 0.8) {
    view = MAP_STOPS[2]; stop = 2; arc = seg(p, 0.81, 0.89);
  }
  const viewRef = useRef(view); viewRef.current = view;
  const arcRef = useRef(arc); arcRef.current = arc;

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true });
    if (!gl) return undefined;
    const vs = `attribute vec2 pos; attribute vec3 col; attribute float phase; attribute float glow;
      uniform vec2 uCenter; uniform float uZoom; uniform float uDot; uniform float uSizeMul;
      uniform float uAspect; uniform float uTargetX; uniform float uScreenSpace;
      varying vec3 vCol; varying float vPhase; varying float vGlow;
      void main(){
        // Correct the lon/lat degree scale for the panel aspect so continents
        // are not vertically stretched, and centre the market left of the card.
        float yScale = uAspect * 146.0 / 360.0;
        vec2 t = uScreenSpace > 0.5 ? pos : vec2(
          (pos.x - uCenter.x) * uZoom + uTargetX,
          (pos.y - uCenter.y) * uZoom * yScale + 0.50
        );
        gl_Position = vec4(t.x * 2.0 - 1.0, 1.0 - t.y * 2.0, 0.0, 1.0);
        gl_PointSize = uDot * uSizeMul * (0.75 + glow * 0.55) * (0.65 + uZoom * 0.45);
        vCol = col; vPhase = phase; vGlow = glow;
      }`;
    const fs = `precision mediump float;
      uniform float uTime; uniform float uAlphaMul; uniform float uArc; uniform float uIsArc;
      varying vec3 vCol; varying float vPhase; varying float vGlow;
      void main(){
        vec2 d = gl_PointCoord - 0.5;
        float r2 = dot(d, d);
        if (r2 > 0.25) discard;
        float soft = smoothstep(0.25, 0.05, r2);
        float twinkle = 0.72 + 0.28 * sin(uTime * 2.2 + vPhase * 6.28);
        float a = soft * uAlphaMul * mix(1.0, twinkle, vGlow);
        if (uIsArc > 0.5) a *= step(vPhase, uArc);
        gl_FragColor = vec4(vCol, a);
      }`;
    const sh = (type, code) => { const s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog); gl.useProgram(prog);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const makeBuffer = (rows) => {
      const data = new Float32Array(rows.length * 7);
      rows.forEach((d, i) => data.set([d.x, d.y, ...d.rgb, d.phase, d.glow], i * 7));
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      return { buf, count: rows.length };
    };
    const land = makeBuffer(dots);
    // Arc points are rebuilt every frame in screen space: start on the
    // current market anchor under the current pan/zoom, end at the glass
    // card edge. Drawing it in map space sent it across the wrong continent.
    const arcRows = Array.from({ length: 91 }, (_, i) => ({
      x: 0, y: 0, rgb: [0.55, 0.85, 1.0], phase: i / 90, glow: 1,
    }));
    const arcBuf = makeBuffer(arcRows);
    const arcData = new Float32Array(arcRows.length * 7);
    const bind = ({ buf }) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      const stride = 28;
      [['pos', 2, 0], ['col', 3, 8], ['phase', 1, 20], ['glow', 1, 24]].forEach(([name, size, off]) => {
        const loc = gl.getAttribLocation(prog, name);
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride, off);
      });
    };
    const U = (n) => gl.getUniformLocation(prog, n);
    let raf = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(2, devicePixelRatio || 1);
      canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const tick = (t) => {
      raf = requestAnimationFrame(tick);
      if (document.hidden) return;
      const v = viewRef.current;
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      const aspect = canvas.width / canvas.height;
      const targetX = aspect < 1 ? 0.5 : 0.38;
      gl.uniform2f(U('uCenter'), v.center[0], v.center[1]);
      gl.uniform1f(U('uZoom'), v.zoom);
      gl.uniform1f(U('uAspect'), aspect);
      gl.uniform1f(U('uTargetX'), targetX);
      gl.uniform1f(U('uTime'), t / 1000);
      gl.uniform1f(U('uDot'), (canvas.width / MAP_COLS) * 1.25);
      // Bloom pass: big soft violet points under the sharp cores.
      bind(land);
      gl.uniform1f(U('uScreenSpace'), 0);
      gl.uniform1f(U('uIsArc'), 0);
      gl.uniform1f(U('uSizeMul'), 3.1); gl.uniform1f(U('uAlphaMul'), 0.16);
      gl.drawArrays(gl.POINTS, 0, land.count);
      gl.uniform1f(U('uSizeMul'), 1); gl.uniform1f(U('uAlphaMul'), 0.96);
      gl.drawArrays(gl.POINTS, 0, land.count);
      const yScale = aspect * 146 / 360;
      const start = [
        (v.anchor[0] - v.center[0]) * v.zoom + targetX,
        (v.anchor[1] - v.center[1]) * v.zoom * yScale + 0.5,
      ];
      const end = aspect < 1 ? [0.5, 0.72] : [0.632, 0.4];
      const ctrl = [(start[0] + end[0]) / 2, Math.min(start[1], end[1]) - 0.2];
      arcRows.forEach((d, i) => {
        const u = i / 90;
        const x = (1 - u) * (1 - u) * start[0] + 2 * (1 - u) * u * ctrl[0] + u * u * end[0];
        const y = (1 - u) * (1 - u) * start[1] + 2 * (1 - u) * u * ctrl[1] + u * u * end[1];
        arcData.set([x, y, ...d.rgb, d.phase, d.glow], i * 7);
      });
      bind(arcBuf);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, arcData);
      gl.uniform1f(U('uScreenSpace'), 1);
      gl.uniform1f(U('uIsArc'), 1);
      gl.uniform1f(U('uArc'), arcRef.current);
      gl.uniform1f(U('uSizeMul'), 1.35); gl.uniform1f(U('uAlphaMul'), 0.95);
      gl.drawArrays(gl.POINTS, 0, arcBuf.count);
    };
    resize(); raf = requestAnimationFrame(tick);
    addEventListener('resize', resize);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); };
  }, [dots]);

  return (
    <section className="pin-wrap map-wrap-section" ref={wrapRef} id="network">
      <div className="pin map-pin">
        <div className="map-panel">
          <canvas ref={canvasRef} className="world-map-gl" role="img" aria-label="Dotted world map of creator markets across North and South America, Europe, Africa, Asia and Australia" />
          <div className="map-head">
            <h2>One brief, posted by local creators in every market you sell in.</h2>
            <div className="map-chips">
              <span><strong>250,000+</strong> creators</span>
              <span><strong>140+</strong> countries</span>
            </div>
          </div>
          <div className="map-glass-card" key={stop}>
            <span className="eyebrow light">Market {stop + 1} of 3</span>
            <h3>{MAP_STOPS[stop].title}</h3>
            <p>{MAP_STOPS[stop].body}</p>
            <div className="map-stop-dots" aria-hidden="true">
              {MAP_STOPS.map((_, i) => <span key={i} className={i === stop ? 'on' : ''} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- testimonials word sweep ---------- */

const QUOTES = [
  { text: 'They run the whole operation so we can stay focused on product.', by: 'Consumer AI brand, marketing lead', avatar: 2 },
  { text: 'The ability to run this simultaneously across India and the Middle East with a consistent content standard was exactly what we needed.', by: 'AI SaaS brand, growth team', avatar: 7 },
  { text: 'We needed organic distribution that could actually scale, not one-off influencer posts. 8x built us a creator network from scratch, and within the first few months we went from testing to our biggest organic channel.', by: 'Head of Growth, HR Tech brand', avatar: 11 },
];

function SweepQuote({ quote }) {
  const ref = useRef(null);
  const p = useScrollProgress(ref);
  const words = quote.text.split(' ');
  const lit = Math.floor(seg(p, 0.05, 0.8) * words.length);
  return (
    <blockquote className="sweep-quote" ref={ref}>
      <p>
        {words.map((w, i) => (
          <React.Fragment key={i}>
            {i === 4 && <span className="inline-avatar"><Avatar i={quote.avatar} size={44} /></span>}
            <span className={i < lit ? 'lit' : i === lit ? 'current' : ''}>{w} </span>
          </React.Fragment>
        ))}
      </p>
      <cite>{quote.by}</cite>
    </blockquote>
  );
}

function Testimonials() {
  return (
    <section className="testimonials">
      <div className="testimonials-head">
        <p className="eyebrow">Testimonials</p>
        <h2>WHAT BRANDS<br /><span className="grad-text">SAY.</span></h2>
      </div>
      <div className="testimonials-quotes">
        {QUOTES.map((q) => <SweepQuote key={q.by} quote={q} />)}
      </div>
    </section>
  );
}

/* ---------- case bento ---------- */

const CASES = [
  {
    id: 'scale', stat: '20K+', label: 'creators', sub: 'In 44+ countries, on their own accounts.',
    headline: 'Organic distribution that could actually scale',
    quote: 'The volume and consistency they operate at is unlike anything we had seen from a UGC partner before.',
    by: 'Head of Growth, HR Tech brand',
    bullets: ['20,000+ creators in 44+ countries', 'Posting from their own accounts, in their own words', 'From testing to the biggest organic channel in the first few months'],
    portrait: 5,
  },
  {
    id: 'speed', stat: '3–5 days', label: 'to first videos', sub: 'Influencer campaigns take 2–4 weeks.',
    headline: 'Creators live within two weeks',
    quote: 'It felt less like working with an agency and more like having a dedicated growth team embedded in our pipeline.',
    by: 'Marketing Lead, Career Tech brand',
    bullets: ['Creators live and content going out daily', 'Formats tested in real time', 'A dedicated growth team feel, without the headcount'],
    portrait: 9,
  },
  {
    id: 'platforms', stat: '3', label: 'platforms', sub: 'TikTok, Instagram, YouTube',
    headline: 'A team genuinely invested in the outcome',
    quote: '8x handled everything, sourcing creators who fit our wellness audience and iterating on content until the right formats clicked.',
    by: 'Brand Manager, DTC wellness brand',
    bullets: ['Creator sourcing and product seeding handled', 'Content iterated until formats click', 'Organic presence grown beyond what paid alone delivered'],
    portrait: 13,
  },
];

function CaseBento() {
  const [open, setOpen] = useState(null);
  const tileRefs = useRef({});
  const expandRef = useRef(null);
  const toggleCase = (c) => {
    if (open === c.id) { setOpen(null); return; }
    const tile = tileRefs.current[c.id];
    const from = tile ? tile.getBoundingClientRect() : null;
    setOpen(c.id);
    // FLIP: start the expanded panel transformed onto the clicked tile,
    // then release to identity so it grows out of the tile.
    requestAnimationFrame(() => {
      const el = expandRef.current;
      if (!el || !from) return;
      const to = el.getBoundingClientRect();
      el.style.transition = 'none';
      el.style.transformOrigin = 'top left';
      // Uniform scale only: a non-uniform FLIP scale stretches faces and type.
      const flipScale = Math.min(from.width / to.width, from.height / to.height);
      el.style.transform = `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${flipScale})`;
      el.style.opacity = '0.6';
      requestAnimationFrame(() => {
        el.style.transition = 'transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1), opacity 0.45s ease';
        el.style.transform = 'none';
        el.style.opacity = '1';
      });
    });
  };
  const openCase = CASES.find((c) => c.id === open);
  return (
    <section className="bento-section">
      <Reveal><h2 className="bento-heading">20,000+ creators in 44+ countries, posting your brand from their own accounts, in their own words.</h2></Reveal>
      {/* Measured grid x56-1848: 10 columns unit 171, gap 9, two rows 257
          total 523. Face 171x257 portrait, case 352x257, stat 171x124. */}
      <div className="bento-grid">
        {CASES.map((c, i) => (
          <React.Fragment key={c.id}>
            <div className={`bento-tile stat-tile bt-case-${i} ${i === 1 ? 'white-tile' : ''}`} ref={(el) => { tileRefs.current[c.id] = el; }}>
              <strong>{c.stat}</strong><span className="bento-label">{c.label}</span><p>{c.sub}</p>
              <button className="plus-btn" aria-label={`Expand case: ${c.headline}`} aria-expanded={open === c.id} onClick={() => toggleCase(c)}>
                {open === c.id ? '×' : '+'}
              </button>
            </div>
            <div className={`bento-tile portrait-tile bt-port-${i}`}><Portrait i={c.portrait} className="fill" /><span className="brief-card-cap"><Play size={11} />{FORMATS[i]}</span></div>
          </React.Fragment>
        ))}
        <div className="bento-tile portrait-tile bt-extra-top"><Portrait i={0} className="fill" /><span className="brief-card-cap"><Play size={11} />Hook</span></div>
        <div className="bento-tile phone-tile bt-phone">
          <div className="mini-phone"><Portrait i={17} className="fill" /><span className="mini-phone-bar" /></div>
          <p>Posted from their own accounts</p>
        </div>
        <div className="bento-tile white-tile logo-tile bt-logo"><span>Consumer AI</span><span>AI SaaS</span><span>HR Tech</span><span>DTC Wellness</span></div>
        <div className="bento-tile white-tile chart-tile bt-chart">
          <div className="dot-matrix small" aria-hidden="true">
            {Array.from({ length: 60 }, (_, i) => <span key={i} className={(i % 12) < 3 + Math.floor(i / 12) * 2 ? 'on' : ''} />)}
          </div>
          <p>Views, tracked the moment they land</p>
        </div>
        <div className="bento-tile stat-tile bt-extra-stat">
          <strong>140+</strong><span className="bento-label">countries</span>
          <p>Local creators in every market you sell in.</p>
        </div>
        {[11, 16, 1, 18, 14].map((idx, i) => (
          <div className={`bento-tile portrait-tile bt-extra-${i}`} key={idx}>
            <Portrait i={idx} className="fill" />
            <span className="brief-card-cap"><Play size={11} />{FORMATS[i % FORMATS.length]}</span>
          </div>
        ))}
      </div>
      {openCase && (
        <div className="case-expanded" key={openCase.id} ref={expandRef}>
          <button className="case-close" aria-label="Close case" onClick={() => setOpen(null)}>×</button>
          <div className="case-copy">
            <span className="eyebrow light">{openCase.by}</span>
            <h3>{openCase.headline}</h3>
            <blockquote>“{openCase.quote}”</blockquote>
            <ul>{openCase.bullets.map((b) => <li key={b}><Check size={14} />{b}</li>)}</ul>
          </div>
          <Portrait i={openCase.portrait} className="case-portrait" />
        </div>
      )}
    </section>
  );
}

/* ---------- pricing pinned pan ---------- */

function Pricing() {
  const [expanded, setExpanded] = useState(null);
  // Flat cards, no tilt or pan warp. Expand grows one card to 549x758 and
  // compresses the other to a 127px spine.
  const panel = (id) => expanded === id ? 'expanded' : expanded ? 'strip' : '';
  return (
    <section className="pricing-wrap" id="pricing">
      <div className="pricing-pin">
        <Reveal><h2 className="pricing-heading">You run it. <span className="grad-text">Or we do.</span></h2></Reveal>
        <div className={`pricing-track ${expanded ? 'has-expanded' : ''}`}>
          <article className={`price-panel self ${panel('self')}`}>
            {expanded === 'full' ? (
              <button className="strip-label" onClick={() => setExpanded('self')}>YOU RUN IT.</button>
            ) : (
              <>
                <div className="price-copy">
                  <span className="price-tag">Self Service · Most popular</span>
                  <h3>YOU RUN IT.</h3>
                  <p><strong>Start where you are.</strong> Post jobs and let real creators apply. Accept who you want, message them directly, and review every video before it posts.</p>
                  <ul>
                    <li><Check size={14} />250,000+ creators in 140+ countries</li>
                    <li><Check size={14} />Post jobs, review applicants, message creators</li>
                    <li><Check size={14} />Real-time analytics and content tracking</li>
                    <li><Check size={14} />7-day free trial, cancel anytime</li>
                  </ul>
                  <div className="hero-ctas">
                    <button className="btn btn-blue"><span className="btn-icon light"><Plane size={15} /></span>Try for free</button>
                    {expanded === 'self'
                      ? <button className="btn btn-ghost" onClick={() => setExpanded(null)}>Back</button>
                      : <button className="btn btn-ghost" onClick={() => setExpanded('self')}>Discover more</button>}
                  </div>
                </div>
                <div className="price-visual">
                  <div className="tilt-phone"><Portrait i={6} className="fill" /><span className="mini-phone-bar" /></div>
                  <div className="price-dash">
                    <strong>250,000+</strong><span>creators in 140+ countries</span>
                    <div className="app-bars" aria-hidden="true">{[40, 58, 48, 72, 64, 88].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
                  </div>
                </div>
              </>
            )}
          </article>
          <article className={`price-panel full ${panel('full')}`}>
            {expanded === 'self' ? (
              <button className="strip-label" onClick={() => setExpanded('full')}>OR WE DO.</button>
            ) : (
              <>
                <div className="price-copy">
                  <span className="price-tag light">Full Service · We handle everything</span>
                  <h3>OR WE DO.</h3>
                  <p><strong>Scale when you're ready.</strong> End-to-end management. Strategy, creators, content, and payments. We handle everything so you don't have to.</p>
                  <ul>
                    <li><Check size={14} />Full campaign management</li>
                    <li><Check size={14} />Creative strategy &amp; hooks</li>
                    <li><Check size={14} />Creator sourcing, management &amp; payments</li>
                    <li><Check size={14} />Real-time reporting &amp; weekly reviews</li>
                  </ul>
                  <div className="hero-ctas">
                    <button className="btn btn-white"><Calendar size={15} />Book a call · 15 min</button>
                    {expanded === 'full'
                      ? <button className="btn btn-outline" onClick={() => setExpanded(null)}>Back</button>
                      : <button className="btn btn-outline" onClick={() => setExpanded('full')}>Discover more</button>}
                  </div>
                </div>
                <div className="price-visual fan">
                  {[2, 8, 15].map((idx, i) => (
                    <div key={idx} className={`fan-phone fp${i}`}><Portrait i={idx} className="fill" /></div>
                  ))}
                  <span className="dotted-badge"><Check size={18} /></span>
                </div>
              </>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}

/* ---------- final CTA ---------- */

function FinalCta() {
  const ref = useRef(null);
  const p = useScrollProgress(ref);
  const t = easeOut(seg(p, 0, 0.85));
  return (
    <section className="final-cta" ref={ref}>
      <div className="final-pills">
        <span>20K+ creators</span><span>44+ countries</span><span>3–5 days to first videos</span>
      </div>
      <p className="final-copy">20,000+ creators in 44+ countries, posting your brand from their own accounts, in their own words.</p>
      <button className="btn btn-blue" onClick={() => scrollToId('pricing')}><span className="btn-icon light"><Plane size={15} /></span>Try for free</button>
      <h2 className="break-out" style={{ transform: `translateY(${(1 - t) * 120}px) scale(${0.92 + t * 0.08})`, backgroundPosition: `50% ${100 - t * 100}%` }}>
        BREAK OUT.
      </h2>
    </section>
  );
}

export default function BrandsPage() {
  return (
    <main>
      <OneBrief />
      <HowItWorks />
      <Machine />
      <Interstitial />
      <LogoMarquee />
      <WorldMap />
      <Testimonials />
      <CaseBento />
      <Pricing />
      <FinalCta />
    </main>
  );
}
