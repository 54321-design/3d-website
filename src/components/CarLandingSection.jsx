import { useCallback, useRef, useState } from "react";

const highlightShots = [
  { label: "SEO Optimization", badge: "Top Rankings" },
  { label: "Paid Ads Management", badge: "Google & Meta" },
  { label: "Social Media Growth", badge: "Live Analytics" },
];

const telemetry = [
  { label: "Clients Served", value: "200+" },
  { label: "Avg. ROI Delivered", value: "4.8x" },
  { label: "Ad Spend Managed", value: "$2.5M+" },
];

const CarLandingSection = () => {
  const iframeRef = useRef(null);
  const [showModal, setShowModal] = useState(false);
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const sendMessage = useCallback((type) => {
    const iframeWindow = iframeRef.current?.contentWindow;
    if (!iframeWindow) return;
    iframeWindow.postMessage({ type }, window.location.origin);
  }, []);

  const handleCarouselFocus = useCallback(() => {
    sendMessage("FOCUS_CAROUSEL");
  }, [sendMessage]);

  const handleOpenModal = () => {
    setShowModal(true);
    setUrl("");
    setError("");
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setUrl("");
    setError("");
  };

  const handleSubmit = () => {
    if (!url.trim()) {
      setError("Please enter your website URL.");
      return;
    }
    const cleaned = url.trim().startsWith('http') ? url.trim() : 'https://' + url.trim();
    window.open(
      `https://www.seobility.net/en/seocheck/?url=${encodeURIComponent(cleaned)}`,
      "_blank",
      "noopener,noreferrer"
    );
    handleCloseModal();
  };

  return (
    // ✅ FIXED: removed className="immersive-stage" — that class adds mt-24 and container
    // constraints which conflict with fullscreen video. Only use it on the inner content div.
    <section
      id="drive"
      style={{
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
        height: '100vh',
      }}
    >
      {/* Fullscreen video background */}
      <video
        src="/videos/game.mp4"
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: 'absolute',
          top: 0, left: 0,
          width: '100%', height: '100%',
          objectFit: 'cover',
          zIndex: 0,
        }}
      />

      {/* Dark overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'rgba(0,0,0,0.75)',
        zIndex: 1,
      }} />

      {/* Hidden iframe */}
      <iframe
        ref={iframeRef}
        src="/car-landing.html"
        title="DigiBirds360 immersive preview"
        scrolling="no"
        loading="lazy"
        style={{ display: 'none' }}
      />

      {/* ✅ FIXED: immersive-stage class moved here (inner content only) */}
      <div
        className="immersive-stage"
        style={{
          position: 'relative',
          zIndex: 2,
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          // override the mt-24 from .immersive-stage since we're centering vertically
          marginTop: 0,
        }}
      >
        <div className="immersive-stage__grid" style={{ width: '100%' }}>
          <div className="immersive-stage__copy">
            <span className="eyebrow-chip">
              <span className="dot" />
              Our Services
            </span>
            <h2>DigiBirds360 — Full-Spectrum Digital Marketing.</h2>
            <p>
              We help brands soar with data-driven strategies, high-converting ad
              campaigns, and powerful social media presence. From SEO to paid
              media, we manage every touchpoint of your digital journey to deliver
              measurable growth and real results.
            </p>

            <div className="immersive-stage__chips">
              {highlightShots.map(({ label, badge }) => (
                <span key={label}>
                  {label}
                  <small>{badge}</small>
                </span>
              ))}
            </div>

            <ul className="immersive-stage__list">
              <li>End-to-end campaign management across Google, Meta, and LinkedIn.</li>
              <li>Real-time performance dashboards with full transparency on spend and ROI.</li>
              <li>Creative content production tailored for every platform and audience.</li>
            </ul>

            <div className="immersive-stage__actions">
              <button className="connect-wallet-btn" type="button" onClick={handleCarouselFocus}>
                <span>View Our Work</span>
              </button>
              <button className="ghost-button" type="button" onClick={handleOpenModal}>
                Get Free Audit
              </button>
            </div>
          </div>

          <div className="immersive-stage__media" style={{ minHeight: '320px' }}>
          <div className="immersive-stage__glow" />
          <div className="immersive-stage__metrics">
              {telemetry.map(({ label, value }) => (
                <article key={label}>
                  <p>{value}</p>
                  <span>{label}</span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SEO Audit Modal */}
      {showModal && (
        <div
          onClick={handleCloseModal}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.7)',
            backdropFilter: 'blur(6px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: '#0f0f0f',
              border: '1px solid rgba(245,166,35,0.3)',
              borderRadius: '20px',
              padding: '2.5rem',
              width: '100%',
              maxWidth: '480px',
              boxShadow: '0 0 60px rgba(245,166,35,0.15)',
              position: 'relative',
            }}
          >
            <button
              onClick={handleCloseModal}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1.2rem',
                background: 'none',
                border: 'none',
                color: 'rgba(255,255,255,0.5)',
                fontSize: '1.4rem',
                cursor: 'pointer',
                lineHeight: 1,
              }}
            >
              ✕
            </button>

            <div style={{
              width: '52px', height: '52px',
              background: 'rgba(245,166,35,0.15)',
              border: '1px solid rgba(245,166,35,0.4)',
              borderRadius: '12px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.5rem',
              marginBottom: '1.25rem',
            }}>
              🔍
            </div>

            <h3 style={{ color: '#fff', fontSize: '1.4rem', fontWeight: '700', marginBottom: '0.4rem' }}>
              Free SEO Audit
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem', marginBottom: '1.75rem', lineHeight: 1.6 }}>
              Enter your website URL and we'll analyze your SEO health instantly — powered by Seobility.
            </p>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              background: 'rgba(255,255,255,0.05)',
              border: `1px solid ${error ? '#ff4d4d' : 'rgba(255,255,255,0.12)'}`,
              borderRadius: '10px',
              padding: '0 1rem',
              marginBottom: error ? '0.5rem' : '1.5rem',
              transition: 'border 0.2s',
            }}>
              <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.85rem', marginRight: '0.5rem' }}>
                https://
              </span>
              <input
                type="text"
                placeholder="yourwebsite.com"
                value={url}
                onChange={e => { setUrl(e.target.value); setError(""); }}
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                autoFocus
                style={{
                  flex: 1,
                  background: 'none',
                  border: 'none',
                  outline: 'none',
                  color: '#fff',
                  fontSize: '0.95rem',
                  padding: '0.85rem 0',
                }}
              />
            </div>

            {error && (
              <p style={{ color: '#ff4d4d', fontSize: '0.8rem', marginBottom: '1rem' }}>{error}</p>
            )}

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button
                onClick={handleCloseModal}
                style={{
                  flex: 1, padding: '0.75rem', borderRadius: '10px',
                  border: '1px solid rgba(255,255,255,0.12)', background: 'transparent',
                  color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', cursor: 'pointer', fontWeight: '500',
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                style={{
                  flex: 2, padding: '0.75rem', borderRadius: '10px',
                  border: 'none', background: '#f5a623', color: '#000',
                  fontSize: '0.9rem', fontWeight: '700', cursor: 'pointer', transition: 'opacity 0.2s',
                }}
                onMouseOver={e => e.currentTarget.style.opacity = '0.85'}
                onMouseOut={e => e.currentTarget.style.opacity = '1'}
              >
                Analyze My Website →
              </button>
            </div>

            <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.75rem', textAlign: 'center', marginTop: '1.25rem' }}>
              Powered by Seobility • Free • No signup required
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default CarLandingSection;