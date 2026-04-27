import { useEffect, useRef } from "react";
import gsap from "gsap";

const Hero = () => {
    const videoRef = useRef();
    const textRef = useRef();

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        // Play video immediately on load
        video.play();

        // When laptop fully opens — fade in text
        video.onended = () => {
            gsap.to(textRef.current, {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power2.out"
            });
        };
    }, []);

    return (
        <section id="hero" style={{ position: 'relative' }}>
            <div>
                <h1>Welcome to Digibirds360</h1>
                <p>Where Brands Take Flight in the Digital World</p>
            </div>

            <video
                ref={videoRef}
                src="/videos/hero.mp4"
                muted
                playsInline
                preload="auto"
            />

            {/* Text appears after laptop fully opens */}
            <div
                ref={textRef}
                style={{
                    position: 'absolute',
                    top: '42%',
                    left: '50%',
                    transform: 'translateX(-50%) translateY(20px)',
                    textAlign: 'center',
                    pointerEvents: 'none',
                    zIndex: 10,
                    width: '60%',
                    opacity: 0,
                }}
            >
                <p style={{
                    color: '#00cfff',
                    fontSize: '0.75rem',
                    fontWeight: '700',
                    letterSpacing: '0.3em',
                    textTransform: 'uppercase',
                    marginBottom: '0.3rem',
                    textShadow: '0 0 15px rgba(0,207,255,0.9)',
                }}>
                    Full-Spectrum Agency
                </p>
                <h2 style={{
                    color: '#ffffff',
                    fontSize: 'clamp(1.2rem, 3.5vw, 2.5rem)',
                    fontWeight: '800',
                    textShadow: '0 0 30px rgba(255,255,255,0.5)',
                    margin: 0,
                }}>
                    Welcome to DigiBirds360
                </h2>
                <p style={{
                    color: 'rgba(255,255,255,0.85)',
                    fontSize: '0.8rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    marginTop: '0.3rem',
                }}>
                    Performance Marketing Agency
                </p>
            </div>
        </section>
    );
};

export default Hero;