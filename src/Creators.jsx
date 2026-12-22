import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Portrait, Avatar, Reveal, Plane, Check, Play,
  useScrollProgress, useCycle, clamp01, seg, easeOut, scrollToId,
} from './shared.jsx';

/* ---------- ring light steps (pinned) ---------- */

const RING_STEPS = [
  { title: 'APPLY.', text: 'Send one video. A person on our team watches it, not a bot. No portfolio, no minimum followers.' },
  { title: 'PICK A BRIEF.', text: 'Briefs from real brands land in your inbox. Pick the ones that fit you. Some start today.' },
  { title: 'MAKE IT.', text: 'Film it your way, in your own words. Your coach helps you sharpen the hook.' },
  { title: 'GET PAID.', text: 'Base pay on every approved post, and a bonus on your views on top. Bonus caps vary by campaign.' },
];

function PhoneScreen({ stage }) {
  const screens = [
    <div className="phone-screen" key="a">
      <span className="phone-eyebrow">Your application</span>
      <Portrait i={3} className="phone-video" />
      <span className="phone-line wide" /><span className="phone-line" />
      <span className="phone-cta">Send one video</span>
    </div>,
    <div className="phone-screen" key="b">
      <span className="phone-eyebrow">Briefs inbox</span>
      {['AI apps', 'Wellness', 'Careers'].map((c, i) => (
        <div className="phone-brief" key={c}><Avatar i={i * 4 + 2} size={30} /><span>{c}</span><em>{i === 0 ? 'Starts today' : 'New'}</em></div>
      ))}
      <span className="phone-cta">Pick a brief</span>
    </div>,
    <div className="phone-screen" key="c">
      <span className="phone-eyebrow">Filming</span>
      <Portrait i={10} className="phone-video" />
      <p className="phone-tip">Hook tip: say the payoff in the first two seconds.</p>
      <span className="record-dot" aria-hidden="true" />
    </div>,
    <div className="phone-screen" key="d">
      <span className="phone-eyebrow">Earnings</span>
      <strong className="phone-balance">Paid weekly</strong>
      <div className="app-bars" aria-hidden="true">{[34, 48, 42, 62, 74, 90].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
      <span className="phone-line wide" /><span className="phone-line" />
      <span className="phone-cta">Base pay + view bonus</span>
    </div>,
  ];
  return <div className="ring-phone" key={stage} data-stage={stage}>{screens[stage]}</div>;
}

function RingSteps() {
  const ref = useRef(null);
  const p = useScrollProgress(ref);
  // One stage index drives heading, paragraph, phone screen and ring quarter.
  const stage = Math.min(3, Math.floor(p * 4));
  const local = Math.min(1, p * 4 - stage);
  const litFrac = (stage + easeOut(seg(local, 0, 0.75))) / 4;
  const R = 350; const C = 2 * Math.PI * R;
  const dash = `${C * litFrac} ${C}`;
  return (
    <section className="pin-wrap ring-wrap" ref={ref} id="how-it-works">
      <div className="pin ring-pin">
        <div className="ring-left">
          <p className="eyebrow light">How it works</p>
          <p className="ring-sub">Four steps, from your first video to payday. Each one lights the ring.</p>
          <div className="ring-headings">
            {RING_STEPS.map((s, i) => (
              <h2 key={s.title} data-stage={i} className={i === stage ? 'active' : i < stage ? 'done' : ''}>{s.title}</h2>
            ))}
          </div>
          <p className="ring-para" key={stage} data-stage={stage}>{RING_STEPS[stage].text}</p>
          <button className="btn btn-white" onClick={() => scrollToId('apply')}>
            <span className="btn-icon"><Plane size={15} /></span>Apply as a creator
          </button>
        </div>
        <div className="ring-stage" aria-hidden="true">
          <svg viewBox="0 0 840 840" className="ring-svg" data-lit={litFrac.toFixed(3)}>
            <defs>
              <filter id="ring-bloom" x="-35%" y="-35%" width="170%" height="170%">
                <feGaussianBlur stdDeviation="22" />
              </filter>
              <linearGradient id="ring-tube" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="55%" stopColor="#e3edff" />
                <stop offset="100%" stopColor="#b9d2ff" />
              </linearGradient>
            </defs>
            <circle cx="420" cy="420" r={R} className="ring-unlit" />
            <circle cx="420" cy="420" r={R} className="ring-bloom" strokeDasharray={dash} transform="rotate(-90 420 420)" />
            <circle cx="420" cy="420" r={R} className="ring-lit" strokeDasharray={dash} transform="rotate(-90 420 420)" />
            <circle cx="420" cy="420" r={R} className="ring-core" strokeDasharray={dash} transform="rotate(-90 420 420)" />
          </svg>
          <div className="ring-glow" style={{ opacity: 0.18 + litFrac * 0.82 }} />
          <PhoneScreen stage={stage} />
        </div>
      </div>
    </section>
  );
}

/* ---------- earnings calculator ---------- */

function DigitRoll({ value }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const start = performance.now(); const a = from.current; const b = value;
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 400);
      const v = a + (b - a) * easeOut(t);
      setShown(v);
      if (t < 1) raf = requestAnimationFrame(tick); else from.current = b;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <>{Math.round(shown).toLocaleString()}</>;
}

function Calculator() {
  const ref = useRef(null);
  const p = useScrollProgress(ref);
  const [videos, setVideos] = useState(20);
  const [viewsK, setViewsK] = useState(2.1);
  const [live] = useCycle(4, 2000);
  const base = 22;
  const bonusPerVideo = viewsK * 2;
  const perVideo = base + bonusPerVideo;
  const monthly = videos * perVideo;
  const liveViews = Math.round(viewsK * 1000 * (0.7 + live * 0.22));
  return (
    <section className="calc-section" ref={ref} id="earnings">
      <h2 className="calc-giant" style={{ transform: `translateX(${(p - 0.5) * -60}px)` }}>GET PAID.</h2>
      <div className="calc-grid">
        <div className="calc-left">
          <p className="eyebrow">Estimate calculation</p>
          <div className="slider-block">
            <label htmlFor="videos">Videos a month <strong>{videos}</strong></label>
            <input id="videos" type="range" min="4" max="60" step="1" value={videos} onChange={(e) => setVideos(Number(e.target.value))} />
            <span className="slider-est">Estimated <strong>${Math.round(videos * base).toLocaleString()}</strong> base pay</span>
          </div>
          <div className="slider-block">
            <label htmlFor="views">Average views a video <strong>{viewsK.toFixed(1)}K</strong></label>
            <input id="views" type="range" min="0.5" max="100" step="0.1" value={viewsK} onChange={(e) => setViewsK(Number(e.target.value))} />
            <span className="slider-est">Estimated <strong>${Math.round(videos * bonusPerVideo).toLocaleString()}</strong> view bonus</span>
          </div>
          <p className="calc-foot">Paid weekly by Stripe, PayPal, bank transfer or crypto, in 30 countries.</p>
          <p className="calc-foot dim">Illustrative rates only. Actual pay varies by campaign; estimates are before campaign-specific bonus caps.</p>
        </div>
        <div className="calc-phone-wrap" style={{ transform: `translateY(${(p - 0.5) * 70}px)` }}>
          <div className="calc-phone">
            <span className="phone-eyebrow">Earnings</span>
            <strong className="calc-phone-total">$<DigitRoll value={monthly} /></strong>
            <span className="phone-line wide" /><span className="phone-line" />
            <div className="app-bars" aria-hidden="true">{[36, 50, 44, 66, 80, 94].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
            <span className="phone-cta">Paid weekly</span>
          </div>
        </div>
        <div className="calc-right">
          <div className="live-card" key={live}>
            <span className="live-card-top">Video {Math.min(videos, live + 1)} of {videos} · {liveViews.toLocaleString()} views</span>
            <strong>Estimate ${perVideo.toFixed(2)}</strong>
            <span>Estimate: ${base} base pay + view bonus</span>
          </div>
          <div className="monthly-card">
            <strong>$<DigitRoll value={monthly} /></strong>
            <span>a month, estimated</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- creator bento ---------- */

const BENTO = [
  { kind: 'stat', title: 'NO MEETINGS.', text: 'No fixed hours, either: you post when it fits.', speed: -30 },
  { kind: 'photo', i: 1, speed: 46 },
  { kind: 'stat', title: '30 MIN A DAY.', text: 'Two videos, filmed and posted, whenever it fits your schedule.', speed: 24 },
  { kind: 'count', title: '25,978', text: 'videos posted by the network', speed: -52 },
  { kind: 'story', name: 'Vane', place: 'Spain', i: 12, text: 'Uses base pay for reliable side income, then treats performance bonuses as upside. The flexible schedule makes it practical to keep creating every week.', speed: 38 },
  { kind: 'stat', title: 'MOST DO IT ON THE SIDE.', text: 'Alongside a full-time job or school.', speed: -20 },
  { kind: 'story', name: 'Julie', place: 'United States', i: 7, text: 'Started on a fresh account and improved the hook and pacing with feedback from 8x.', speed: 56 },
  { kind: 'stat', title: 'NO MINIMUM FOLLOWERS.', text: 'Apply with one video. No portfolio needed.', speed: -44 },
  { kind: 'stat', title: 'READ BY A PERSON.', text: 'An account manager reads every application. No bots, no waiting list.', speed: 28 },
  { kind: 'count', title: '$20,000', text: 'Some creators earn $20,000 a month.', speed: -36 },
  { kind: 'story', name: 'Kyle', place: 'Germany', i: 16, text: 'Turned coaching notes into a repeatable format: simpler hook, faster setup, clearer payoff. His campaign videos started reaching beyond his usual audience.', speed: 48 },
  { kind: 'photo', i: 18, speed: -58 },
  { kind: 'stat', title: 'PAID WEEKLY.', text: 'By Stripe, PayPal, bank transfer or crypto, in 30 countries.', speed: 34 },
  { kind: 'count', title: '250K+', text: 'creators in the network', speed: -26 },
  { kind: 'photo', i: 4, speed: 42 },
  { kind: 'stat', title: 'THREE TO FIVE AT ONCE.', text: 'Campaigns, for creators in the middle tier.', speed: -48 },
];

function CreatorBento() {
  const ref = useRef(null);
  const p = useScrollProgress(ref);
  return (
    <section className="creator-bento" ref={ref} id="stories">
      <Reveal><h2>What creators are <span className="grad-text">building</span></h2></Reveal>
      <div className="creator-bento-grid">
        {BENTO.map((c, idx) => (
          <div
            key={idx}
            className={`cb-card ${c.kind}`}
            style={{ transform: `translateY(${(p - 0.5) * c.speed}px) rotate(${idx % 3 === 0 ? -0.6 : idx % 3 === 1 ? 0.5 : 0}deg)` }}
          >
            {c.kind === 'photo' && <Portrait i={c.i} className="fill" />}
            {c.kind === 'story' && (
              <>
                <Portrait i={c.i} className="cb-story-photo" />
                <p className="cb-name"><strong>{c.name}</strong><span>{c.place}</span></p>
                <p>{c.text}</p>
              </>
            )}
            {(c.kind === 'stat' || c.kind === 'count') && (
              <>
                <strong className="cb-title">{c.title}</strong>
                <p>{c.text}</p>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- briefs folder stack + apply ---------- */

const BRIEF_STEPS = [
  { n: '01', title: 'A brief is a paid video job', text: 'It names a real product, the kind of video to make (a demo, a tutorial, a testimonial or a hook) and where it goes. You pick the ones you want.', tab: 'AI apps' },
  { n: '02', title: 'Film it, send it, get paid', text: 'Base pay on every approved post, and a bonus on your views on top. Bonus caps vary by campaign.', tab: 'Careers' },
  { n: '03', title: 'New accounts for every campaign', text: 'Videos go out on TikTok and Instagram accounts set up for each campaign, so you need no followers and your own account stays yours.', tab: 'Wellness' },
  { n: '04', title: 'Take on as many as you post well', text: 'Creators in the middle run three to five at a time.', tab: 'Everyday' },
  { n: '05', title: 'To apply, send one video', text: 'Record or upload up to a minute about yourself. No portfolio, no minimum followers. A person reads every application, and you hear back in a few days.', tab: 'Apply' },
];

const BRIEF_ROWS = {
  'AI apps': [['AI app demo', 'Demo', 'Starts today'], ['AI tool tutorial', 'Tutorial', 'Starts this week'], ['AI app testimonial', 'Testimonial', 'Starts today']],
  Careers: [['Career tool demo', 'Demo', 'Starts this week'], ['Job search hook', 'Hook', 'Starts today'], ['Career app tutorial', 'Tutorial', 'Starts this week']],
  Wellness: [['Wellness product demo', 'Demo', 'Starts today'], ['Morning routine hook', 'Hook', 'Starts this week'], ['Wellness testimonial', 'Testimonial', 'Starts today']],
  Everyday: [['Everyday product demo', 'Demo', 'Starts today'], ['Kitchen gadget hook', 'Hook', 'Starts this week'], ['Home product tutorial', 'Tutorial', 'Starts today']],
};

function ApplyCard() {
  const [mode, setMode] = useState('Upload');
  const [step, setStep] = useState(0);
  const steps = ['Video', 'About you', 'Creator', 'Interests', 'How you heard'];
  return (
    <div className="apply-card">
      <div className="inbox-head"><strong>Your application</strong><span>you@example.com</span></div>
      <div className="apply-progress" aria-label={`Step ${step + 1} of 5`}>
        {steps.map((s, i) => (
          <span key={s} className={i === step ? 'on' : i < step ? 'done' : ''}><i>{i + 1}</i>{s}</span>
        ))}
      </div>
      <div className="apply-radios" role="radiogroup" aria-label="How to send your video">
        {['Upload', 'Record', 'Link'].map((m) => (
          <button key={m} role="radio" aria-checked={mode === m} className={mode === m ? 'on' : ''} onClick={() => setMode(m)}>{m}</button>
        ))}
      </div>
      <label className="dropzone">
        <input type="file" accept="video/mp4,video/quicktime,video/webm" hidden />
        <strong>{mode === 'Link' ? 'Paste a link to your video' : 'Drop your video here'}</strong>
        <span>MP4, MOV or WebM · up to 200 MB · up to a minute about yourself</span>
      </label>
      <p className="apply-note">Your application goes straight to the 8x creator team. A person reads every application.</p>
      <button className="btn btn-blue" onClick={() => setStep((s) => Math.min(4, s + 1))}>
        Next<Play size={12} />
      </button>
      <span className="apply-state">Step {step + 1} of 5 · not submitted</span>
    </div>
  );
}

function BriefsStack() {
  const ref = useRef(null);
  const p = useScrollProgress(ref);
  const active = Math.min(4, Math.floor(p * 5));
  const cardRefs = useRef([]);
  const goCard = (i) => {
    const el = cardRefs.current[i];
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 110, behavior: 'smooth' });
  };
  return (
    <section className="briefs-section" ref={ref} id="apply">
      <div className="briefs-left">
        <Reveal>
          <h2>Get paid to make short videos for real brands.</h2>
          <p>Once you're in, the jobs, called briefs, land in your inbox, and you film them on your phone.</p>
        </Reveal>
        <ol className="briefs-steps">
          {BRIEF_STEPS.map((s, i) => (
            <li key={s.n} className={i === active ? 'active' : ''}>
              <button onClick={() => goCard(i)}>
                <span className="briefs-step-n">{s.n}</span>
                <span><strong>{s.title}</strong><em>{s.text}</em></span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="briefs-right">
        {BRIEF_STEPS.map((s, i) => (
          <div className="folder-card" key={s.tab} ref={(el) => { cardRefs.current[i] = el; }} style={{ top: `${104 + i * 14}px` }}>
            <div className="folder-tabs" role="tablist" aria-label="Brief categories">
              {BRIEF_STEPS.map((t, j) => (
                <button key={t.tab} role="tab" aria-selected={j === i} className={j === i ? 'on' : ''} onClick={() => goCard(j)}>{t.tab}</button>
              ))}
            </div>
            {s.tab === 'Apply' ? <ApplyCard /> : (
              <div className="inbox-card">
                <div className="inbox-head"><strong>Inbox</strong><span>you@example.com</span></div>
                <p className="inbox-sub">{s.tab} · Briefs for you · Campaign briefs</p>
                {BRIEF_ROWS[s.tab].map(([name, format, when], r) => (
                  <div className="brief-row" key={name}>
                    <Portrait i={i * 4 + r} className="brief-row-thumb" />
                    <span className="brief-row-meta"><strong>{name}</strong><em>{format} · {when}</em></span>
                    <span className="brief-row-pay">$15–30 a post<em>+ view bonus</em></span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */

const FAQS = [
  ['Do I have to show my face in the videos?', 'Yes. Our top-performing videos feature creators on camera. That is what builds trust with viewers and drives conversions. You do not need to be a professional, but you do need to be comfortable speaking on camera.'],
  ['What if my videos do not go viral?', 'You still get paid your base per-post rate as long as you post consistently and follow the brief. Going viral is a bonus on top of guaranteed payments, not a requirement to earn.'],
  ['Can I do this alongside a full-time job or school?', 'Yes, and most of our creators do. Filming and posting two videos a day typically takes about 30 minutes, whenever it fits your schedule. There are no meetings and no fixed hours.'],
  ['Will I have to use my personal accounts?', 'No. You post from brand-new TikTok and Instagram accounts created for the campaign. Your personal accounts and identity stay completely separate.'],
  ['How do I get paid, and how often?', 'Payouts run weekly through standard methods: Stripe, PayPal, bank transfer or crypto, depending on your country. We currently pay creators in 30 countries.'],
  ['What types of content can I post on 8x?', 'Most campaigns focus on short-form social videos, product demos, testimonials, tutorials, hooks, and creator-led UGC. Each campaign brief explains the content format, platform, and requirements.'],
  ['How many campaigns can I run at once?', 'As many as you can post for well. Creators in the middle run three to five at a time.'],
  ['How long does a review take?', 'Usually a few days. If you are a fit you will hear from us by email, and signing in with that same address takes you straight to your first campaign.'],
];

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="faq-section">
      <div className="faq-head">
        <p className="eyebrow">FAQ · 8 questions</p>
        <h2>YOUR QUERIES,<br /><span className="grad-text">ANSWERED.</span></h2>
      </div>
      <div className="faq-panel">
        <img className="faq-woman" src="/generated/faq-woman.webp" alt="" />
        <div className="faq-list">
          {FAQS.map(([q, a], i) => (
            <div className={`faq-item ${open === i ? 'open' : ''}`} key={q}>
              <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                <span className="faq-n">{String(i + 1).padStart(2, '0')}</span>
                <span className="faq-q">{q}</span>
                <span className="faq-plus" aria-hidden="true">+</span>
              </button>
              <div className="faq-answer"><p>{a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- app download QR ---------- */

function QrPattern({ seed }) {
  const cells = useMemo(() => {
    const out = [];
    for (let y = 0; y < 21; y += 1) {
      for (let x = 0; x < 21; x += 1) {
        const finder = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
        const on = finder
          ? (x === 0 || x === 6 || y === 0 || y === 6 || x === 14 || x === 20 || y === 14 || y === 20 || ((x > 1 && x < 5) && (y > 1 && y < 5)) || ((x > 15 && x < 19) && (y > 1 && y < 5)) || ((x > 1 && x < 5) && (y > 15 && y < 19)))
          : ((x * 13 + y * 29 + seed * 7) % 5) < 2;
        if (on) out.push([x, y]);
      }
    }
    return out;
  }, [seed]);
  return (
    <svg viewBox="0 0 21 21" className="qr-svg" aria-hidden="true">
      {cells.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />)}
    </svg>
  );
}

function AppDownload() {
  const [os, setOs] = useState('iPhone');
  return (
    <section className="app-section">
      <div className="app-panel">
        <div className="app-copy">
          <h2>READY TO TURN YOUR CONTENT INTO <span className="grad-text">CASH?</span></h2>
          <div className="qr-card" key={os}>
            <QrPattern seed={os === 'iPhone' ? 1 : 4} />
            <span>Scan to get the app on {os}</span>
          </div>
          <div className="os-toggle" role="tablist" aria-label="Phone type">
            {['iPhone', 'Android'].map((o) => (
              <button key={o} role="tab" aria-selected={os === o} className={os === o ? 'on' : ''} onClick={() => setOs(o)}>{o}</button>
            ))}
          </div>
          <div className="hero-ctas">
            <button className="btn btn-blue">Download on the App Store</button>
            <button className="btn btn-ghost">Get it on Google Play</button>
          </div>
        </div>
        <div className="app-visual" aria-hidden="true">
          <span className="blob b1" /><span className="blob b2" /><span className="blob b3" />
          <div className="calc-phone app-phone">
            <span className="phone-eyebrow">Earnings</span>
            <strong className="calc-phone-total">$1,284.50</strong>
            <div className="app-bars">{[36, 50, 44, 66, 80, 94].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
            <span className="phone-line wide" /><span className="phone-line" />
            <span className="phone-cta">Paid weekly</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function CreatorsPage() {
  return (
    <main>
      <RingSteps />
      <Calculator />
      <CreatorBento />
      <BriefsStack />
      <Faq />
      <AppDownload />
    </main>
  );
}
