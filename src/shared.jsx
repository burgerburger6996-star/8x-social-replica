import React, { useEffect, useRef, useState } from 'react';

/* ---------- hooks ---------- */

// Progress 0..1 as a tall section scrolls through the viewport (pinned scrub).
export function useScrollProgress(ref) {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const v = total > 0
        ? Math.min(1, Math.max(0, -rect.top / total))
        : Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (window.innerHeight + el.offsetHeight)));
      setP((prev) => (Math.abs(prev - v) > 0.0005 ? v : prev));
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [ref]);
  return p;
}

export function useCycle(count, ms, paused = false) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (paused) return undefined;
    const t = setInterval(() => setI((v) => (v + 1) % count), ms);
    return () => clearInterval(t);
  }, [count, ms, paused]);
  return [i, setI];
}

export function useCounter(target, active, dur = 1200) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!active) return undefined;
    let raf; const start = performance.now();
    const tick = () => {
      const t = Math.min(1, (performance.now() - start) / dur);
      setV(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) raf = setTimeout(tick, 32);
    };
    tick();
    return () => clearTimeout(raf);
  }, [target, active, dur]);
  return v;
}

export function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.18 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${seen ? 'seen' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

export const clamp01 = (v) => Math.min(1, Math.max(0, v));
export const seg = (p, a, b) => clamp01((p - a) / (b - a));
export const easeOut = (t) => 1 - Math.pow(1 - t, 3);

/* ---------- portraits (generated contact sheet crops) ---------- */

export function Portrait({ i = 0, className = '', style }) {
  const col = i % 5; const row = Math.floor(i / 5) % 4;
  // The contact sheet is 1600x1440: each cell is 320x360 (ratio 0.889).
  // Render the whole sheet as one uniformly scaled image and cover-crop the
  // selected cell in CSS (see .portrait-sheet). The old background-size
  // 500% 400% forced the cell to fill any container exactly, stretching
  // faces in every tile whose ratio was not 0.889.
  return (
    <div
      className={`portrait ${className}`}
      style={{ '--col': col, '--row': row, ...style }}
      aria-hidden="true"
    >
      <img className="portrait-sheet" src="/generated/creators-sheet.webp" alt="" draggable="false" />
    </div>
  );
}

export function Avatar({ i = 0, size = 40 }) {
  return <Portrait i={i} className="avatar" style={{ width: size, height: size }} />;
}

/* ---------- icons ---------- */

export const Plane = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.9 2.1 2.7 10.6c-.9.4-.9 1.7.1 2l4.8 1.5 1.9 5.8c.3.9 1.5 1.1 2.1.4l2.6-3 4.9 3.6c.8.6 2 .2 2.2-.8l2.3-16.6c.2-1.1-.9-1.9-1.7-1.4ZM8.6 13.2l10.7-7.4-8.9 8.2-.4 3.4-1.4-4.2Z" /></svg>
);
export const Calendar = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
);
export const Arrow = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7" /></svg>
);
export const Check = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12.5 9.5 18 20 6.5" /></svg>
);
export const Sparkle = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.1 7.9L22 12l-7.9 2.1L12 22l-2.1-7.9L2 12l7.9-2.1L12 2Z" /></svg>
);
export const Play = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5-13-7.5Z" /></svg>
);

export function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ---------- header ---------- */

const NAV = {
  brands: [['How it works', 'how-it-works'], ['Network', 'network'], ['Pricing', 'pricing']],
  creators: [['How it works', 'how-it-works'], ['Earnings', 'earnings'], ['Stories', 'stories']],
};

export function Header({ page, navigate }) {
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const lastY = useRef(0);
  const upRun = useRef(0);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      const dy = y - lastY.current;
      setSolid(y > vh * 0.82);
      // Hide on the first downward movement. In the hero-exit zone (hero
      // bottom blocks passing the top of the screen) the header stays hidden
      // whatever the scroll direction, so it can never collide with the hero
      // CTAs or the Creator label. It returns on a deliberate scroll up once
      // clear of that zone, or near the very top.
      const inHeroExit = y > vh - 340 && y < vh + 180;
      if (y < 24) { setHidden(false); upRun.current = 0; }
      else if (inHeroExit) { setHidden(true); upRun.current = 0; }
      else if (dy > 2) { setHidden(true); upRun.current = 0; }
      else if (dy < -2) {
        upRun.current += -dy;
        if (upRun.current > 70) setHidden(false);
      }
      lastY.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);
  return (
    <header className={`header ${hidden ? 'hidden' : ''} ${solid ? 'solid' : ''}`}>
      <div className="header-left">
        <button className="wordmark" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="8x Social home">
          8x <span>SOCIAL</span>
        </button>
        <div className="segmented" role="tablist" aria-label="Audience">
          <button role="tab" aria-selected={page === 'brands'} className={page === 'brands' ? 'active' : ''} onClick={() => navigate('/for-brands')}>Brands</button>
          <button role="tab" aria-selected={page === 'creators'} className={page === 'creators' ? 'active' : ''} onClick={() => navigate('/for-creators')}>Creators</button>
        </div>
      </div>
      <nav className="header-nav" aria-label="Page">
        {NAV[page].map(([label, id]) => (
          <button key={id} onClick={() => scrollToId(id)}>{label}</button>
        ))}
      </nav>
      <div className="header-right">
        <button className="login">Log in</button>
        <button className="btn btn-white btn-sm" onClick={() => scrollToId(page === 'brands' ? 'pricing' : 'apply')}>
          <span className="btn-icon"><Plane size={14} /></span>
          {page === 'brands' ? 'Start campaign' : 'Apply now'}
        </button>
      </div>
    </header>
  );
}

/* ---------- hero ---------- */

const NOTIFS = {
  brands: [
    ['TikTok', 'Your post is live'],
    ['Instagram', 'Views are coming in'],
    ['Comments', 'New comments, right now'],
    ['YouTube', 'Another video just posted'],
  ],
  creators: [
    ['Approved', 'Your video was approved'],
    ['Bonus', 'View bonus added to your balance'],
    ['Coach', 'Your coach left you a note'],
    ['Inbox', 'A new brief just landed'],
  ],
};

export function CharRoll({ text, className = '' }) {
  return (
    <span className={`char-roll ${className}`} aria-label={text}>
      {text.split('').map((ch, i) => (
        <span key={i} aria-hidden="true" style={{ animationDelay: `${i * 28}ms` }}>{ch === ' ' ? ' ' : ch}</span>
      ))}
    </span>
  );
}

/* Animated film grain: WebGL fragment noise, ~6% over the whole page. */
export function GrainShader() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: false });
    if (!gl) return undefined;
    const vs = 'attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }';
    const fs = `precision mediump float; uniform vec2 uRes; uniform float uTime;
      float hash(vec2 v){ return fract(sin(dot(v, vec2(127.1,311.7)) + uTime*43.7) * 43758.5453); }
      void main(){ float n = hash(floor(gl_FragCoord.xy)); gl_FragColor = vec4(vec3(0.5 + (n - 0.5) * 0.55), 0.055); }`;
    const sh = (type, code) => { const s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog); gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uRes = gl.getUniformLocation(prog, 'uRes');
    let raf = 0; let last = 0;
    const resize = () => {
      canvas.width = innerWidth; canvas.height = innerHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };
    const tick = (t) => {
      raf = requestAnimationFrame(tick);
      if (t - last < 66 || document.hidden) return; // ~15fps grain shimmer
      last = t;
      gl.uniform1f(uTime, t / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    resize(); raf = requestAnimationFrame(tick);
    addEventListener('resize', resize);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={ref} className="grain-canvas" aria-hidden="true" />;
}

export function Hero({ page, navigate }) {
  const brands = page === 'brands';
  const [n] = useCycle(NOTIFS[page].length, 3400);
  const [label, text] = NOTIFS[page][n];
  // Hero copy fades out as the hero scrolls away, well before any block could
  // reach the fixed header zone at the top of the screen.
  const [fade, setFade] = useState(0);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const vh = window.innerHeight;
        setFade(Math.min(1, Math.max(0, (window.scrollY - vh * 0.72) / (vh * 0.28))) * 0.35);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);
  const fadeStyle = {
    opacity: 1 - fade,
    transform: `translateY(${fade * -34}px)`,
    pointerEvents: fade > 0.4 ? 'none' : undefined,
  };
  const line1 = brands ? 'REAL PEOPLE.' : 'YOU POST.';
  const line2 = brands ? 'REAL REACH.' : 'WE PAY.';
  return (
    <section className="hero">
      <div className="hero-flash" aria-hidden="true" />
      <div className="hero-photo" style={fadeStyle}>
        <img src="/generated/hero-centre.webp" alt="Creator in a black coat jumping in front of a blue backdrop sheet, filming herself with a blue phone" />
      </div>
      <div className="notif" key={n} style={fadeStyle}>
        <Avatar i={3} size={34} />
        <span className="notif-text"><strong>{label}</strong><span>{text}</span></span>
        <span className="notif-now">now</span>
      </div>
      <div className="hero-stat-block" style={fadeStyle}>
        <div className="hero-stat-row">
          <p className="hero-stat">250,000+</p>
          <p className="hero-stat-label">creators in the network</p>
        </div>
        <div className="hero-avatars" aria-hidden="true">
          {[1, 6, 11, 16].map((i) => <Avatar key={i} i={i} size={38} />)}
        </div>
      </div>
      <div className="hero-copy" style={fadeStyle}>
        <p className="hero-para">
          {brands
            ? 'Your brand, posted by thousands of real creators, from their own accounts.'
            : 'Make videos for real brands. Get paid for every approved post, plus a bonus on your views. No minimum followers.'}
        </p>
        <button className="hero-cross-link" onClick={() => navigate(brands ? '/for-creators' : '/for-brands')}>
          {brands ? 'Creator? Join the network' : 'Brand? Start a campaign'}<Arrow size={14} />
        </button>
      </div>
      <div className="hero-actions" style={fadeStyle}>
        <div className="hero-ctas">
          {brands ? (
            <>
              <button className="btn btn-blue" onClick={() => scrollToId('pricing')}><span className="btn-icon light"><Plane size={15} /></span>Try for free</button>
              <button className="btn btn-outline" onClick={() => scrollToId('pricing')}><Calendar size={15} />Book a call · 15 min</button>
            </>
          ) : (
            <>
              <button className="btn btn-blue" onClick={() => scrollToId('apply')}><span className="btn-icon light"><Plane size={15} /></span>Apply as a creator</button>
              <button className="btn btn-outline" onClick={() => scrollToId('earnings')}>See what you could earn</button>
            </>
          )}
        </div>
      </div>
      <h1 className="hero-title" style={fadeStyle}>
        <span className="hero-line1"><CharRoll text={line1} /></span>
        <span className="hero-line2">
          <CharRoll text={line2.split(' ')[0] + ' '} className="line2-white" />
          <CharRoll text={line2.split(' ').slice(1).join(' ')} className="line2-grad" />
        </span>
      </h1>
    </section>
  );
}

/* ---------- crossover banner + footer ---------- */

const InstagramGlyph = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
  </svg>
);
const TikTokGlyph = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16.6 3c.4 2.2 1.8 3.7 4.1 4v3c-1.6 0-3-.5-4.1-1.3v6.5c0 3.4-2.4 5.8-5.7 5.8A5.6 5.6 0 0 1 5.2 15c0-3.2 2.6-5.7 6-5.5v3.1c-1.6-.3-3 .8-3 2.4 0 1.4 1.1 2.5 2.6 2.5 1.6 0 2.7-1.2 2.7-3.1V3h3.1Z" />
  </svg>
);
const LinkedInGlyph = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4.98 3.5a2.49 2.49 0 1 1 0 4.98 2.49 2.49 0 0 1 0-4.98ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.7 4.8 6.1V21h-4v-5.5c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9V9Z" />
  </svg>
);

export function Crossover({ page, navigate }) {
  const brands = page === 'brands';
  return (
    <section className="crossover-surround">
      <div className="crossover">
        <img src="/generated/crossover-creators.webp" alt="" />
        <div className="crossover-copy">
          <p className="crossover-eyebrow">{brands ? 'Creator?' : 'Brand?'}</p>
          <h2>
            {brands ? <>YOU POST.<br />WE <span>PAY.</span></> : <>REAL PEOPLE.<br />REAL <span>REACH.</span></>}
          </h2>
          <p className="crossover-para">{brands
            ? 'Make videos for real brands. Get paid for every approved post, plus a bonus on your views. No minimum followers.'
            : 'Your brand, posted by thousands of creators from their own accounts, in their own voice.'}</p>
          <div className="crossover-actions">
            <button className="crossover-primary" onClick={() => navigate(brands ? '/for-creators' : '/for-brands')}>
              <span className="crossover-disc"><Plane size={14} /></span>
              {brands ? 'Join as a creator' : 'Start a campaign'}
            </button>
            <button className="crossover-link" onClick={() => navigate(brands ? '/for-creators' : '/for-brands')}>
              {brands ? 'See what you could earn' : 'See how it works'} <Arrow size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

const FOOTER_COLS = [
  ['Brands', ['How it works', 'Managed service', 'Pricing', 'Book a call'], '/for-brands'],
  ['Creators', ['How it works', 'Earnings', 'Apply', 'FAQ', 'Get the app'], '/for-creators'],
  ['Company', ['Blog', 'Careers', 'LinkedIn'], null],
];

export function Footer({ navigate }) {
  return (
    <footer className="footer-surround">
      <div className="footer">
        <div className="footer-scene" aria-hidden="true">
          <div className="footer-mountain mountain-back" />
          <div className="footer-mountain mountain-mid" />
          <div className="footer-mountain mountain-front" />
          <p className="footer-giant">8x SOCIAL</p>
        </div>
        <div className="footer-top">
          <div className="footer-brand">
            <p className="footer-wordmark">8x <span>SOCIAL</span></p>
            <p className="footer-tag">Your brand, posted by thousands of creators from their own accounts, in their own voice.</p>
            <div className="footer-socials" aria-label="Social links">
              <button aria-label="Instagram"><InstagramGlyph /></button>
              <button aria-label="TikTok"><TikTokGlyph /></button>
              <button aria-label="LinkedIn"><LinkedInGlyph /></button>
            </div>
          </div>
          {FOOTER_COLS.map(([heading, items, path], i) => (
            <nav key={heading} className={`footer-col footer-col-${i + 1}`} aria-label={heading}>
              <h4>{heading}</h4>
              {items.map((item) => (
                <button key={item} onClick={path ? () => navigate(path) : undefined}>{item}</button>
              ))}
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© 2026 8x Social Inc.</span>
          <span className="footer-legal"><button>Privacy</button><button>Terms</button><button>Your privacy choices</button></span>
        </div>
      </div>
    </footer>
  );
}
