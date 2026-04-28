const BannerSection = () => {
  return (
    <>
      <section
        className="banner-section"
        style={{
          width: '100%',                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     
          height: '100vh',
          minHeight: '500px',
          backgroundImage: 'url(/Banner.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Dark overlay */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0, 0, 0, 0.55)',
          zIndex: 1
        }} />

        <div style={{
          position: 'relative',
          zIndex: 10,
          textAlign: 'center',
          padding: '0 20px',
          marginTop: '7vh',
        }}>
          <p style={{
            color: '#f5a623',
            fontSize: 'clamp(0.75rem, 1.5vw, 1rem)',
            fontWeight: '600',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            marginBottom: '1rem'
          }}>
            Full-Service Digital Marketing Agency
          </p>

          <h2 style={{
            color: 'white',
            fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
            fontWeight: 'bold',
            marginBottom: '1rem',
            lineHeight: 1.1
          }}>
            Digibirds360
          </h2>

          <p style={{
            color: 'rgba(255, 255, 255, 0.85)',
            fontSize: 'clamp(1rem, 2vw, 1.4rem)',
            maxWidth: '700px',
            margin: '0 auto 2rem auto',
            lineHeight: 1.6
          }}>
            We help brands soar with data-driven SEO, performance ads,
            social media, and content that converts.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="#waitlist"
              style={{
                backgroundColor: '#f5a623',
                color: '#000',
                padding: '0.75rem 2rem',
                borderRadius: '9999px',
                fontWeight: '700',
                fontSize: '0.95rem',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
              }}
              onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              Get Free Consultation
            </a>
            <a
              href="#features"
              style={{
                backgroundColor: 'transparent',
                color: 'white',
                padding: '0.75rem 2rem',
                borderRadius: '9999px',
                fontWeight: '600',
                fontSize: '0.95rem',
                textDecoration: 'none',
                border: '1px solid rgba(255,255,255,0.4)',
                transition: 'all 0.3s ease',
              }}
              onMouseOver={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.9)'}
              onMouseOut={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'}
            >
              Our Services
            </a>
          </div>
        </div>
      </section>

      {/* Gap between BannerSection and next section */}
      <div style={{ height: '80px', backgroundColor: '#000' }} />
    </>
  );
};

export default BannerSection;