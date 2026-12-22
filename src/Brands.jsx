import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Portrait, Avatar, Reveal, Plane, Calendar, Check, Sparkle, Play,
  useScrollProgress, useCycle, useCounter, clamp01, seg, easeOut, scrollToId,
} from './shared.jsx';

const FORMATS = ['Demo', 'Tutorial', 'Testimonial', 'Hook'];

/* ---------- One brief card wall (pinned) ---------- */

const PHRASES = ['THOUSANDS OF CREATORS.', 'EVERY MARKET YOU SELL IN.', 'POSTED FROM THEIR OWN ACCOUNTS.'];

function OneBrief() {
  const ref = useRef(null);
  const p = useScrollProgress(ref);
  const phrase = Math.min(2, Math.floor(p * 3));
  const cards = useMemo(() => Array.from({ length: 20 }, (_, i) => i), []);
  return (
    <section className="pin-wrap brief-wrap" ref={ref}>
      <div className="pin brief-pin">
        <div className="brief-left">
          <p className="eyebrow light">One brief</p>
          <h2 className="brief-heading">
            <span>YOU APPROVE</span>
            <span className="brief-phrase" key={phrase}>{PHRASES[phrase]}</span>
            <span className="grad-text">ONE BRIEF.</span>
          </h2>
          <p className="brief-para">
            You approve one brief. Creators from a network of 250,000+ make it their own,
            and post it from their own accounts.
          </p>
          <button className="btn btn-white" onClick={() => scrollToId('pricing')}>
            <span className="btn-icon"><Plane size={15} /></span>Start campaign
          </button>
          <div className="brief-dots" aria-hidden="true">
            {PHRASES.map((_, i) => <span key={i} className={i === phrase ? 'on' : ''} />)}
          </div>
        </div>
        <div className="brief-wall" aria-hidden="true">
          {cards.map((i) => {
            const col = i % 4; const row = Math.floor(i / 4);
            const t = easeOut(seg(p, 0.04 + i * 0.038, 0.16 + i * 0.038));
            const hero = i === 0 ? 1 - seg(p, 0, 0.3) : 0;
            const parallax = (col - 1.5) * (p - 0.5) * -46;
            return (
              <div
                key={i}
                className="brief-card"
                style={{
                  left: `${col * 25.5}%`,
                  top: `${-29 + (3 - col) * 4.5 + row * 37.5}%`,
                  opacity: i === 0 ? 1 : t,
                  transform: `translate(${-hero * 120}%, ${parallax + (1 - t) * 70 + hero * 30}px) scale(${0.86 + 0.14 * t + hero * 0.85})`,
                  zIndex: i === 0 ? 30 : 10 + row,
                }}
              >
                <Portrait i={i} className="fill" />
                <span className="brief-card-cap"><Play size={11} />{FORMATS[i % 4]}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- gradient wipe band ---------- */

function GradientBand() {
  const ref = useRef(null);
  const p = useScrollProgress(ref);
  return (
    <section className="gradient-band" ref={ref} aria-hidden="true">
      <div className="gradient-band-inner" style={{ backgroundPosition: `50% ${p * 100}%` }} />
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
      {[4, 9, 14].map((idx, r) => (
        <div className="review-row" key={idx}>
          <Portrait i={idx} className="review-thumb" />
          <div className="review-meta">
            <strong>Video {r + 1}</strong>
            <span>{decisions[r] ? decisions[r] : 'Waiting for review'}</span>
          </div>
          <button className="mini-btn approve" onClick={() => setDecisions((d) => ({ ...d, [r]: 'Approved' }))}>Approve</button>
          <button className="mini-btn reject" onClick={() => setDecisions((d) => ({ ...d, [r]: 'Sent back with notes' }))}>Reject</button>
        </div>
      ))}
      <p className="coach-note">Coaching note: sharpen the hook in the first two seconds, then show the product.</p>
    </div>
  );
}

function StageLive({ active }) {
  const views = useCounter(4.2, active, 1600);
  const [feed] = useCycle(3, 2200);
  const feedItems = ['New post live on TikTok', 'Comments coming in on Instagram', 'Another video posted on YouTube'];
  return (
    <div className="stage-body">
      <div className="stage-stat"><strong>{views.toFixed(1)}M</strong><span>views, and counting</span></div>
      <div className="chart-wrap">
        <svg viewBox="0 0 520 180" className="area-chart" aria-hidden="true">
          <defs>
            <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3D7BFF" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#3D7BFF" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path className="chart-area" d="M0,160 C60,150 90,120 140,128 C200,138 230,92 290,98 C350,104 390,58 450,44 L520,26 L520,180 L0,180 Z" fill="url(#chartFill)" />
          <path className="chart-line" d="M0,160 C60,150 90,120 140,128 C200,138 230,92 290,98 C350,104 390,58 450,44 L520,26" fill="none" stroke="#2456F0" strokeWidth="3" strokeLinecap="round" />
          <circle cx="450" cy="44" r="6" fill="#2456F0" stroke="#fff" strokeWidth="3" />
        </svg>
        <span className="chart-tip">Day 27</span>
      </div>
      <div className="split-bars">
        {[['TikTok', 72], ['Instagram', 54], ['YouTube', 38]].map(([n, w]) => (
          <div className="split-row" key={n}><span>{n}</span><span className="split-track"><i style={{ width: `${w}%` }} /></span></div>
        ))}
      </div>
      <p className="live-feed" key={feed}><span className="notif-dot" />{feedItems[feed]}</p>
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
          <p>One brief in. Videos out, every day, from real creators on their own accounts.</p>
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
          <div className="how-copy" key={stage}>
            <span className="how-copy-n">{STAGES[stage].n}</span>
            <h3>{STAGES[stage].name}</h3>
            <p>{STAGES[stage].text}</p>
          </div>
          <div className="dashboard" key={`d${stage}`}>{bodies[stage]}</div>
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
        <div className="machine-buttons">
          {MACHINE_VIEWS.map((v, i) => (
            <button key={v.label} className={`machine-btn ${active === i ? 'active' : ''}`} onClick={() => pick(i)} aria-pressed={active === i}>
              {visited.has(i) && active !== i ? <span className="visited-check"><Check size={11} /></span> : <Sparkle size={13} />}
              {v.label}
            </button>
          ))}
        </div>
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
      </div>
    </section>
  );
}

/* ---------- interstitial ---------- */

function Interstitial() {
  const ref = useRef(null);
  const p = useScrollProgress(ref);
  const line = (a) => {
    const t = easeOut(seg(p, a, a + 0.45));
    return { opacity: t, transform: `translateY(${(1 - t) * 90}px)`, filter: `blur(${(1 - t) * 14}px)` };
  };
  return (
    <section className="pin-wrap interstitial-wrap" ref={ref} aria-hidden="true">
      <div className="pin interstitial-pin">
        <p style={line(0.05)}>REAL PEOPLE.</p>
        <p className="grad-text" style={line(0.35)}>REAL REACH.</p>
      </div>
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

// Rough continent blobs on a 96x46 dot grid, drawn as SVG circles.
const BLOBS = [
  // [cx, cy, rx, ry, glow]
  [15, 11, 10, 5.5, 1], [12, 17, 6, 3.5, 1], [21, 28, 4.5, 7, 0], // Americas
  [45, 9, 4.5, 3.5, 1], [49, 21, 6, 7.5, 0], // Europe, Africa
  [64, 10, 11, 5.5, 1], [68, 19, 4.5, 4.5, 1], [79, 16, 6, 5, 0], // Asia
  [83, 30, 6.5, 4, 1], // Australia
];

function WorldMap() {
  const dots = useMemo(() => {
    const out = [];
    for (let y = 0; y < 46; y += 1) {
      for (let x = 0; x < 96; x += 1) {
        let land = false; let glow = false;
        for (const [cx, cy, rx, ry, g] of BLOBS) {
          const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
          if (d < 1 && ((x * 31 + y * 17) % 7) !== 0) { land = true; if (g) glow = true; }
        }
        if (land) out.push({ x, y, glow });
      }
    }
    return out;
  }, []);
  return (
    <section className="map-section" id="network">
      <div className="map-panel">
        <Reveal>
          <h2>One brief, posted by local creators in every market you sell in.</h2>
          <div className="map-chips">
            <span><strong>250,000+</strong> creators</span>
            <span><strong>140+</strong> countries</span>
          </div>
        </Reveal>
        <div className="map-wrap">
          <svg viewBox="0 0 96 46" className="world-map" aria-hidden="true">
            {dots.map((d, i) => (
              <circle key={i} cx={d.x} cy={d.y} r={d.glow ? 0.42 : 0.34} className={d.glow ? 'dot-glow' : 'dot-dim'} style={{ animationDelay: `${(i % 24) * 0.18}s` }} />
            ))}
          </svg>
          <span className="map-callout mc-us">United States</span>
          <span className="map-callout mc-eu">Europe</span>
          <span className="map-callout mc-in">India and the Middle East</span>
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
      {QUOTES.map((q) => <SweepQuote key={q.by} quote={q} />)}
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
  const openCase = CASES.find((c) => c.id === open);
  return (
    <section className="bento-section">
      <Reveal><h2 className="bento-heading">20,000+ creators in 44+ countries, posting your brand from their own accounts, in their own words.</h2></Reveal>
      <div className="bento-grid">
        {CASES.map((c, i) => (
          <React.Fragment key={c.id}>
            <div className={`bento-tile stat-tile ${i === 1 ? 'white-tile' : ''}`}>
              <strong>{c.stat}</strong><span className="bento-label">{c.label}</span><p>{c.sub}</p>
              <button className="plus-btn" aria-label={`Expand case: ${c.headline}`} aria-expanded={open === c.id} onClick={() => setOpen(open === c.id ? null : c.id)}>
                {open === c.id ? '×' : '+'}
              </button>
            </div>
            <div className="bento-tile portrait-tile"><Portrait i={c.portrait} className="fill" /><span className="brief-card-cap"><Play size={11} />{FORMATS[i]}</span></div>
          </React.Fragment>
        ))}
        <div className="bento-tile white-tile logo-tile"><span>Consumer AI</span><span>AI SaaS</span><span>HR Tech</span><span>DTC Wellness</span></div>
        <div className="bento-tile phone-tile">
          <div className="mini-phone"><Portrait i={17} className="fill" /><span className="mini-phone-bar" /></div>
          <p>Posted from their own accounts</p>
        </div>
        <div className="bento-tile white-tile chart-tile">
          <div className="dot-matrix small" aria-hidden="true">
            {Array.from({ length: 60 }, (_, i) => <span key={i} className={(i % 12) < 3 + Math.floor(i / 12) * 2 ? 'on' : ''} />)}
          </div>
          <p>Views, tracked the moment they land</p>
        </div>
      </div>
      {openCase && (
        <div className="case-expanded" key={openCase.id}>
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
  const ref = useRef(null);
  const p = useScrollProgress(ref);
  const [expanded, setExpanded] = useState(null);
  // Pan rests with panel one fully inset, holds, then travels exactly one
  // panel width plus gap so panel two rests fully inset at the same 64px.
  const raw = seg(p, 0.14, 0.86);
  const panT = expanded ? 0 : raw * raw * (3 - 2 * raw);
  const panel = (id) => expanded === id ? 'expanded' : expanded ? 'strip' : '';
  return (
    <section className="pin-wrap pricing-wrap" ref={ref} id="pricing">
      <div className="pin pricing-pin">
        <Reveal><h2 className="pricing-heading">You run it. <span className="grad-text">Or we do.</span></h2></Reveal>
        <div className="pricing-track" style={{ '--pan-t': panT }} data-pan={panT.toFixed(3)}>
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
      <GradientBand />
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
