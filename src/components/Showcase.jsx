import {useMediaQuery} from "react-responsive";
import {useGSAP} from "@gsap/react";
import gsap from 'gsap';

const Showcase = () => {
    const isTablet = useMediaQuery({ query: '(max-width: 1024px)'});

    useGSAP(() => {
        if(!isTablet) {
            const timeline = gsap.timeline({
                scrollTrigger: {
                    trigger: '#showcase',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true,
                    pin: true,
                }
            });

            timeline
                .to('.mask img', {
                    transform: 'scale(1.1)'
                }).to('.content', { opacity: 1, y: 0, ease: 'power1.in' });
        }
    }, [isTablet])

    return (
        <section id="showcase" style={{ position: 'relative', width: '100%', height: '100vh', overflow: 'hidden' }}>
            {/* Full screen video */}
            <div className="media" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
                <video
                    src="/videos/game.mp4"
                    loop
                    muted
                    autoPlay
                    playsInline
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                    }}
                />

                {/* Dark overlay so text is readable */}
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(0, 0, 0, 0.45)',
                    zIndex: 1,
                }} />

                {/* Logo mask centered on video */}
                <div className="mask" style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 2,
                }}>
                    <img
                        src="/mask-logo3.svg"
                        style={{ width: 'clamp(300px, 40vw, 600px)', height: 'auto' }}
                    />
                </div>
            </div>

            {/* Content overlay at bottom */}
            <div className="content" style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                zIndex: 3,
                padding: '3rem 4rem',
                background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%)',
            }}>
                <div className="wrapper" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '2rem' }}>
                    <div className="lg:max-lg">
                        <h2 style={{ color: '#fff', fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: '800', marginBottom: '1rem' }}>
                            Growth That's Measurable
                        </h2>

                        <div className="space-y-5 mt-7 pe-10">
                            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.95rem', lineHeight: 1.7 }}>
                                Powered by{" "}
                                <span className="text-white" style={{ color: '#fff', fontWeight: '600' }}>
                                    data-driven strategies and creative excellence
                                </span>
                                , DigiBirds360 delivers
                            </p>
                            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.95rem', lineHeight: 1.7 }}>
                                Full-spectrum digital marketing — from SEO and paid ads to social media and content — engineered to drive real, measurable results for your brand.
                            </p>
                            <p className="text-primary" style={{ color: '#f5a623', fontWeight: '600' }}>
                                Explore our services and results
                            </p>
                        </div>
                    </div>

                    <div className="max-w-3xs space-y-14" style={{ display: 'flex', gap: '3rem' }}>
                        <div className="space-y-2" style={{ textAlign: 'center' }}>
                            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>Over</p>
                            <h3 style={{ color: '#fff', fontSize: '2rem', fontWeight: '800', margin: '0.25rem 0' }}>200+ Clients</h3>
                            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>served across industries</p>
                        </div>
                        <div className="space-y-2" style={{ textAlign: 'center' }}>
                            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>Average</p>
                            <h3 style={{ color: '#fff', fontSize: '2rem', fontWeight: '800', margin: '0.25rem 0' }}>4.8x ROI</h3>
                            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>delivered on ad spend</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default Showcase