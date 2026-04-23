import {useEffect, useRef} from "react";

const Hero = () => {
    const videoRef = useRef();

    useEffect(() => {
        if(videoRef.current) videoRef.current.playbackRate = 2;
    }, []);

    return (
        <section id="hero">
            <div>
                <h1>Welcome to Digibirds360</h1>
                <p>Where Brands Take Flight in the Digital World</p>
            </div>

            <video ref={videoRef} src="/videos/hero.mp4" autoPlay muted playsInline />
        </section>
    )
}
export default Hero