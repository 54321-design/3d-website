const navLinks = [
    { label: "Services", href: "#drive" },
    { label: "Results",  href: "#highlights" },
    { label: "Portfolio",href: "#nft-collection" },
    { label: "Pricing",  href: "#waitlist" },
    { label: "About",    href: "#performance" },
    { label: "Contact",  href: "#features" },
];

const noChangeParts = [
    "Object_84",
    "Object_37",
    "Object_34",
    "Object_12",
    "Object_80",
    "Object_35",
    "Object_36",
    "Object_13",
    "Object_125",
    "Object_76",
    "Object_33",
    "Object_42",
    "Object_58",
    "Object_52",
    "Object_21",
    "Object_10",
];

// ─────────────────────────────────────────────────────────────────────────────
// PERFORMANCE SECTION IMAGES
// The dragon_*.jpg files in /public/3d-images/ are currently being used.
// Simply REPLACE those image files with your own office / team photos,
// keeping the same filenames — or update the src paths below.
//
// Suggested themes per slot:
//   p1 → team brainstorming / whiteboard session
//   p2 → employee working on laptop
//   p3 → analytics dashboard on screen
//   p4 → client presentation / meeting room
//   p5 → wide open-plan office shot  (centre background)
//   p6 → social-media / content creation desk
//   p7 → creative team collaborating
// ─────────────────────────────────────────────────────────────────────────────
const performanceImages = [
    { id: "p1", src: "/3d-images/dragon_1.jpg",  alt: "Team Brainstorming" },
    { id: "p2", src: "/3d-images/dragon_2.jpg",  alt: "Employee on Laptop" },
    { id: "p3", src: "/3d-images/dragon_3.jpg",  alt: "Analytics Dashboard" },
    { id: "p4", src: "/3d-images/dragon_4.jpg",  alt: "Client Presentation" },
    { id: "p5", src: "/3d-images/dragon_5.jpg",  alt: "Office Overview" },
    { id: "p6", src: "/3d-images/dragon_6.jpg",  alt: "Content Creation" },
    { id: "p7", src: "/3d-images/dragon_7.jpg",  alt: "Creative Team" },
];

const performanceImgPositions = [
    { id: "p1", left: 5,    bottom: 65 },
    { id: "p2", right: 10,  bottom: 60 },
    { id: "p3", right: -5,  bottom: 45 },
    { id: "p4", right: -10, bottom: 0  },
    { id: "p5", left: 20,   bottom: 50 },
    { id: "p6", left: 2,    bottom: 30 },
    { id: "p7", left: -5,   bottom: 0  },
];

// ─────────────────────────────────────────────────────────────────────────────
// FEATURES SECTION  (displayed on the MacBook 3-D model screen)
// Videos play on the Macbook — replace with screen-recordings of your own
// dashboards, campaigns, or tools, keeping the same file names.
// ─────────────────────────────────────────────────────────────────────────────
const features = [
    {
        id: 1,
        icon: "/feature-icon1.svg",
        highlight: "SEO Mastery.",
        text: "Digibirds360 skyrockets your search rankings with data-driven SEO strategies that drive organic traffic and lasting visibility.",
        styles: "left-5 md:left-20 top-[20%] opacity-0 translate-y-5",
    },
    {
        id: 2,
        icon: "/feature-icon2.svg",
        highlight: "Paid Ads (PPC).",
        text: "Maximize ROI with precision-targeted Google & Meta ad campaigns engineered to convert clicks into paying customers.",
        styles: "right-5 md:right-20 top-[30%] opacity-0 translate-y-5",
    },
    {
        id: 3,
        icon: "/feature-icon3.svg",
        highlight: "Social Media Growth.",
        text: "We craft scroll-stopping content and community strategies that grow your brand across every major social platform.",
        styles: "left-5 md:left-20 top-[50%] opacity-0 translate-y-5",
    },
    {
        id: 4,
        icon: "/feature-icon4.svg",
        highlight: "Content Marketing.",
        text: "From blogs to video scripts, our content team tells your brand story in a way that educates, engages, and converts.",
        styles: "right-5 md:right-20 top-[70%] opacity-0 translate-y-5",
    },
    {
        id: 5,
        icon: "/feature-icon5.svg",
        highlight: "Analytics & Reporting.",
        text: "Real-time dashboards and monthly reports keep you in full control — every rupee tracked, every decision backed by data.",
        styles: "left-5 md:left-20 top-[90%] opacity-0 translate-y-5",
    },
];

const featureSequence = [
    { videoPath: "/videos/feature-1.mp4", boxClass: ".box1", delay: 1 },
    { videoPath: "/videos/feature-2.mp4", boxClass: ".box2", delay: 0 },
    { videoPath: "/videos/feature-3.mp4", boxClass: ".box3", delay: 0 },
    { videoPath: "/videos/feature-4.mp4", boxClass: ".box4", delay: 0 },
    { videoPath: "/videos/feature-5.mp4", boxClass: ".box5", delay: 0 },
];

const footerLinks = [
    { label: "Privacy Policy", link: "#" },
    { label: "Terms of Use",   link: "#" },
    { label: "Refund Policy",  link: "#" },
    { label: "Legal",          link: "#" },
    { label: "Sitemap",        link: "#" },
];

export {
    features,
    featureSequence,
    footerLinks,
    navLinks,
    noChangeParts,
    performanceImages,
    performanceImgPositions,
};
