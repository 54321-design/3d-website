import { useEffect } from "react";
import NavBar from "./components/NavBar.jsx";
import CarLandingSection from "./components/CarLandingSection.jsx";
import BannerSection from "./components/BannerSection.jsx";
import Hero from "./components/Hero.jsx";
import Animated3DSection from "./components/Animated3DSection.jsx";
import ProductViewer from "./components/ProductViewer.jsx";
import gsap from 'gsap';
import { ScrollTrigger } from "gsap/all";
import Showcase from "./components/Showcase.jsx";
import Performance from "./components/Performance.jsx";
import Features from "./components/Features.jsx";
import Highlights from "./components/Highlights.jsx";
import Waitlist from "./components/Waitlist.jsx";
import Footer from "./components/Footer.jsx";

gsap.registerPlugin(ScrollTrigger)

const App = () => {
    useEffect(() => {
        // Force scroll to top on every page load
        window.history.scrollRestoration = 'manual';
        window.scrollTo(0, 0);
    }, []);

return (
    <main>
        <NavBar />
        <Hero />                {/* intro video */}
        <BannerSection />       {/* text + CTA — no video, gives relief */}
        <CarLandingSection />   {/* services section */}
        <Performance />
        <Animated3DSection />   {/* 3D carousel */}
        <Showcase />            {/* showcase video — now spaced out */}
        <Features />
        <Highlights />
        <Waitlist />
        <Footer />
    </main>
)
}

export default App