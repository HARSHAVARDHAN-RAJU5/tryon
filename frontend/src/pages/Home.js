import React from 'react';
import { useNavigate } from 'react-router-dom';

const MARQUEE_ITEMS = [
  'AI Try-On', 'Indian Fashion', 'IDM-VTON', 'Kurtis',
  'Anarkali', 'Fusion Wear', 'Shop Smarter', 'No Returns',
  'AI Try-On', 'Indian Fashion', 'IDM-VTON', 'Kurtis',
  'Anarkali', 'Fusion Wear', 'Shop Smarter', 'No Returns',
];

const FEATURES = [
  { num: '01', icon: 'AI', title: 'Realistic Try-On', desc: 'Powered by IDM-VTON diffusion model. Not just an overlay — sees your body shape and drapes the outfit realistically.' },
  { num: '02', icon: '⚡', title: 'Results in Seconds', desc: 'Get your try-on result in under 60 seconds. Works on any device without any app download.' },
  { num: '03', icon: '🛍', title: 'Shop Instantly', desc: 'Every outfit links directly to Myntra, Flipkart and Amazon India so you can buy instantly at the best price.' },
  { num: '04', icon: '💬', title: 'Styling Assistant', desc: 'Our AI stylist suggests matching footwear, jewellery and bags to complete your look.' },
  { num: '05', icon: '🔒', title: 'Privacy First', desc: 'Your photos are never stored. Processed in real-time and immediately discarded after your session.' },
  { num: '06', icon: '🇮🇳', title: 'Indian Fashion Focus', desc: 'Kurtas, anarkalis, indo-western fusion and more — curated for Indian body types and sensibilities.' },
];

const STEPS = [
  { n: '01 —', title: 'Browse the Collection', desc: 'Explore kurtis, anarkalis, dresses and more from our curated Indian fashion catalogue.' },
  { n: '02 —', title: 'Upload Your Photo', desc: 'Take a clear front-facing full-body photo in good lighting for the best result.' },
  { n: '03 —', title: 'See the Magic', desc: 'AI generates your try-on in seconds. Then shop directly on Myntra or Flipkart.' },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-left">
          <div className="hero-eyebrow">AI-Powered Virtual Try-On</div>
          <h1 className="hero-title">
            Wear It<br />Before You<br /><em>Buy It.</em>
          </h1>
          <p className="hero-desc">
            Upload your photo, pick any outfit from our collection, and see exactly
            how it looks on you — powered by state-of-the-art AI. No guessing, no returns.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => navigate('/gallery')}>
              Browse Collection
            </button>
            <button className="btn-outline" onClick={() => navigate('/gallery')}>
              How It Works
            </button>
          </div>
          <div className="hero-stats">
            <div>
              <div className="stat-num">20+</div>
              <div className="stat-label">Outfits</div>
            </div>
            <div>
              <div className="stat-num">~45s</div>
              <div className="stat-label">Try-On Time</div>
            </div>
            <div>
              <div className="stat-num">3</div>
              <div className="stat-label">Stores Linked</div>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-tag">SS 2025</div>
          <div className="hero-image-stack">
            <div className="hero-img-card">
              <img
                src="https://images.unsplash.com/photo-1583391733956-6c78276477e1?w=600"
                alt="Kurti"
              />
            </div>
            <div className="hero-img-card">
              <img
                src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500"
                alt="Dress"
              />
            </div>
            <div className="hero-img-card">
              <img
                src="https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500"
                alt="Maxi"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="marquee-strip">
        <div className="marquee-inner">
          {MARQUEE_ITEMS.map((item, i) => (
            <span className="marquee-item" key={i}>
              {item}
              <span className="marquee-dot" />
            </span>
          ))}
        </div>
      </div>

      {/* ── FEATURES ── */}
      <section className="features-section">
        <div className="section-label">Why FashionVault</div>
        <h2 className="section-title">
          The smartest way to<br /><em>shop fashion</em> in India.
        </h2>
        <div className="features-grid">
          {FEATURES.map((f, i) => (
            <div className="feature-card" key={i}>
              <div className="feature-num">{f.num}</div>
              <div className="feature-icon-label">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="how-section">
        <div className="section-label">Process</div>
        <h2 className="section-title">
          Three steps to<br /><em>your perfect</em> outfit.
        </h2>
        <div className="steps-row">
          {STEPS.map((s, i) => (
            <div className="step-card" key={i}>
              <div className="step-num">{s.n}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}