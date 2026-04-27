import { useCallback, useRef } from "react";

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

  const sendMessage = useCallback((type) => {
    const iframeWindow = iframeRef.current?.contentWindow;
    if (!iframeWindow) return;
    iframeWindow.postMessage({ type }, window.location.origin);
  }, []);

  const handleCarouselFocus = useCallback(() => {
    sendMessage("FOCUS_CAROUSEL");
  }, [sendMessage]);

  const handleOpenStandalone = useCallback(() => {
    window.open("/car-landing.html", "_blank", "noopener,noreferrer");
  }, []);

  return (
    <section
      className="immersive-stage"
      id="drive"
      style={{ position: 'relative', overflow: 'hidden', minHeight: '100vh' }}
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
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0,
        }}
      />

      {/* Strong dark overlay — 75% dark so content is clear */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.75)',
        zIndex: 1,
      }} />

      {/* Hidden iframe — keeps postMessage / "View Our Work" button working */}
      <iframe
        ref={iframeRef}
        src="/car-landing.html"
        title="DigiBirds360 immersive preview"
        scrolling="no"
        loading="lazy"
        style={{ display: 'none' }}
      />

      {/* Main content grid — sits on top of video */}
      <div className="immersive-stage__grid" style={{ position: 'relative', zIndex: 2 }}>

        {/* LEFT COPY — completely unchanged */}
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
            <button className="ghost-button" type="button" onClick={handleOpenStandalone}>
              Get Free Audit
            </button>
          </div>
        </div>

        {/* RIGHT — stats only, no iframe visible */}
        <div className="immersive-stage__media">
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
    </section>
  );
};

export default CarLandingSection;