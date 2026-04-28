import {useMediaQuery} from "react-responsive";
import {useGSAP} from "@gsap/react";
import gsap from "gsap";

const Highlights = () => {
    const isMobile = useMediaQuery({  query: '(max-width: 1024px)' });

    useGSAP(() => {
        gsap.to(['.left-column', '.right-column'], {
            scrollTrigger: {
                trigger: '#highlights',
                start: isMobile ? 'bottom bottom' : 'top center'
            },
            y: 0,
            opacity: 1,
            stagger: 0.5,
            duration: 1,
            ease: 'power1.inOut'
        });
    })

    return (
        <section id="highlights">
            <h2>Grow with Digibirds360: Your 360° Marketing Partner.</h2>
            <h3>Here's what sets us apart from the rest.</h3>

            <div className="masonry">
                <div className="left-column">
                    <div>
                        {/* Replace /laptop.png with a team/office image e.g. /office-team.png */}
                        <img src="/laptop.png" alt="Strategy" style={{ maxWidth: '80px', height: 'auto' }} />
                        <p>Data-driven strategies that deliver real, measurable growth for your brand.</p>
                    </div>
                    <div>
                        {/* Replace /sun.png with a results/chart image e.g. /results.png */}
                        <img src="/sun.png" alt="ROI" style={{ maxWidth: '80px', height: 'auto' }} />
                        <p>Guaranteed <br />
                            ROI-focused <br />
                            campaigns.</p>
                    </div>
                </div>
                <div className="right-column">
                    <div className="apple-gradient">
                        {/* Replace /ai.png with a social media image e.g. /social.png */}
                        <img src="/ai.png" alt="Social Media" style={{ maxWidth: '80px', height: 'auto' }} />
                        <p>Build a powerful <br />
                            <span>social media presence.</span></p>
                    </div>
                    <div>
                        {/* Replace /battery.png with a growth image e.g. /growth.png */}
                        <img src="/battery.png" alt="Growth" style={{ maxWidth: '80px', height: 'auto' }} />
                        <p>Achieve up to
                            <span className="green-gradient">{' '}3× revenue{' '}</span>
                            growth with Digibirds360.
                            <span className="text-dark-100">{' '}(Proven client results.)
                            </span></p>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default Highlights