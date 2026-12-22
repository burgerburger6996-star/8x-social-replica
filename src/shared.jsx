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
      const v = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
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
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      setV(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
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
  return (
    <div
      className={`portrait ${className}`}
      style={{
        backgroundImage: 'url(/generated/creators-sheet.webp)',
        backgroundSize: '500% 400%',
        backgroundPosition: `${col * 25}% ${row * 33.333}%`,
        ...style,
      }}
      aria-hidden="true"
    />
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
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > window.innerHeight * 0.82);
      if (y > 160 && y > lastY.current + 4) setHidden(true);
      else if (y < lastY.current - 4 || y < 160) setHidden(false);
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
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

export function Hero({ page, navigate }) {
  const brands = page === 'brands';
  const [n] = useCycle(NOTIFS[page].length, 3400);
  const [label, text] = NOTIFS[page][n];
  return (
    <section className="hero">
      <img className="hero-img" src="/generated/hero.webp" alt="Eight creators in black filming themselves in front of a cobalt blue backdrop" />
      <div className="hero-shade" />
      <div className="notif" key={n}>
        <span className="notif-dot" />
        <strong>{label}</strong>
        <span>{text}</span>
      </div>
      <h1 className="hero-title">
        {brands ? <>REAL PEOPLE.<br />REAL REACH.</> : <>YOU POST.<br />WE PAY.</>}
      </h1>
      <div className="hero-bottom">
        <div className="hero-copy">
          <p className="hero-stat">250,000+ <span>creators in the network</span></p>
          <p className="hero-para">
            {brands
              ? 'Your brand, posted by thousands of real creators, from their own accounts.'
              : 'Make videos for real brands. Get paid for every approved post, plus a bonus on your views. No minimum followers.'}
          </p>
          <div className="hero-ctas">
            {brands ? (
              <>
                <button className="btn btn-white" onClick={() => scrollToId('pricing')}><span className="btn-icon"><Plane size={15} /></span>Try for free</button>
                <button className="btn btn-outline" onClick={() => scrollToId('pricing')}><Calendar size={15} />Book a call</button>
              </>
            ) : (
              <>
                <button className="btn btn-white" onClick={() => scrollToId('apply')}><span className="btn-icon"><Plane size={15} /></span>Apply as a creator</button>
                <button className="btn btn-outline" onClick={() => scrollToId('earnings')}>See what you could earn</button>
              </>
            )}
          </div>
        </div>
        <div className="hero-cross">
          <span className="hero-cross-label">{brands ? 'Creator?' : 'Brand?'}</span>
          <button className="btn btn-outline" onClick={() => navigate(brands ? '/for-creators' : '/for-brands')}>
            {brands ? 'Join the network' : 'Start a campaign'}<Arrow size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------- crossover banner + footer ---------- */

export function Crossover({ page, navigate }) {
  const brands = page === 'brands';
  return (
    <section className="crossover">
      <img src="/generated/leaping.webp" alt="" />
      <div className="crossover-copy">
        <span className="eyebrow light">{brands ? 'Creator' : 'Brand'}</span>
        <h2>{brands ? <>YOU POST.<br />WE PAY.</> : <>REAL PEOPLE.<br />REAL REACH.</>}</h2>
        <p>{brands
          ? 'Join our creator network, get matched with brands, and get paid to create.'
          : 'Your brand, posted by thousands of real creators, from their own accounts.'}</p>
        <div className="hero-ctas">
          <button className="btn btn-white" onClick={() => navigate(brands ? '/for-creators' : '/for-brands')}>
            <span className="btn-icon"><Plane size={15} /></span>
            {brands ? 'Apply as a creator' : 'Start a campaign'}
          </button>
          <button className="btn btn-outline" onClick={() => navigate(brands ? '/for-creators' : '/for-brands')}>
            {brands ? 'How it works for creators' : 'How it works for brands'}
          </button>
        </div>
      </div>
    </section>
  );
}

export function Footer({ navigate }) {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <p className="footer-wordmark">8x SOCIAL</p>
          <p className="footer-tag">Real people. Real reach.</p>
          <div className="footer-socials" aria-label="Social links">
            {['TikTok', 'Instagram', 'YouTube', 'X'].map((s) => (
              <button key={s} aria-label={s}>{s[0]}</button>
            ))}
          </div>
        </div>
        <div className="footer-cols">
          <div>
            <h4>Brands</h4>
            <button onClick={() => navigate('/for-brands')}>For brands</button>
            <button onClick={() => navigate('/for-brands')}>How it works</button>
            <button onClick={() => navigate('/for-brands')}>Pricing</button>
          </div>
          <div>
            <h4>Creators</h4>
            <button onClick={() => navigate('/for-creators')}>For creators</button>
            <button onClick={() => navigate('/for-creators')}>Earnings</button>
            <button onClick={() => navigate('/for-creators')}>Apply</button>
          </div>
          <div>
            <h4>Company</h4>
            <button>About</button>
            <button>Careers</button>
            <button>Contact</button>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 8x Social Inc</span>
        <span className="footer-legal"><button>Privacy</button><button>Terms</button><button>Your privacy choices</button></span>
      </div>
    </footer>
  );
}
