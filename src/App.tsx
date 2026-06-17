import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'motion/react';
import { ShoppingBag, ChevronRight, X, Sparkles, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import Navbar from './components/Navbar';
import SVGBasketball, { BallGradientConfig } from './components/SVGBasketball';
import PromoVideo from './components/PromoVideo';
import BottomLeftPrice from './components/BottomLeftPrice';
import CenterCTA from './components/CenterCTA';
import RightSidebarControls from './components/RightSidebarControls';
import PyramidsScene from './components/PyramidsScene';

// Definition for high-end dynamic sports campaign slide editions
interface Slide {
  id: number;
  wordLeft: string;
  wordRight: string;
  wordDot: string;
  price: string;
  specs: string;
  name: string;
  ballGradient: BallGradientConfig;
  macroTitle: string;
  macroLabel1: string;
  macroSuffix1: string;
  macroDesc1: string;
  macroLabel2: string;
  macroSuffix2: string;
  macroDesc2: string;
  aeroTitle: string;
  aeroLabel1: string;
  aeroSuffix1: string;
  aeroLabel2: string;
  aeroSuffix2: string;
  aeroDesc: string;
  specPebbleVal: string;
  specPebbleSuff: string;
  specPebbleGroup: string;
  specElevation: string;
  specAzimuth: string;
  specCoatingTitle: string;
  specCoatingLabel: string;
  specChannelLabel: string;
}

const CAMPAIGN_SLIDES: Slide[] = [
  {
    id: 1,
    wordLeft: "SPA",
    wordRight: "ING",
    wordDot: ".",
    price: "$34.99",
    specs: "SIZE: 29.5'' • OFFICIAL",
    name: "SPALDING PRO OFFICIAL",
    ballGradient: {
      stop1: "#ff7b2d",
      stop2: "#e04200",
      stop3: "#a31d02",
      stop4: "#500600",
      ballLineColor: "#080100",
      lineHighlight: "#ffa36e",
      glowFrom: "#FF5A00",
    },
    macroTitle: "ELITE CONTROL",
    macroLabel1: "100%",
    macroSuffix1: "MICROFIBER COMPOSITE",
    macroDesc1: "Exclusive leather composite coating material providing superior friction and grip management in all weather conditions.",
    macroLabel2: "0.5mm",
    macroSuffix2: "PEBBLE DEPTH",
    macroDesc2: "Optimized surface texture layout designed for precision handling index and sensitive finger rotation feedback.",
    aeroTitle: "PERFECT FLIGHT",
    aeroLabel1: "0.85",
    aeroSuffix1: "DRAG COEFFICIENT",
    aeroLabel2: "28.5",
    aeroSuffix2: "ROTATIONAL STABILITY",
    aeroDesc: "Symmetrically balanced weight distribution ensures true flight path and consistent rotation speed, critical for long-range precision.",
    specPebbleVal: "1.2mm",
    specPebbleSuff: "PEBBLE HEIGHT",
    specPebbleGroup: "MICRO-TEXTURE",
    specElevation: "ELEVATION: 12.8°",
    specAzimuth: "AZIMUTH: 45.2°",
    specCoatingTitle: "High-Tack",
    specCoatingLabel: "COATING SPEC",
    specChannelLabel: "CHANNEL DEPTH",
  },
  {
    id: 2,
    wordLeft: "STE",
    wordRight: "LTH",
    wordDot: ".",
    price: "$49.99",
    specs: "SIZE: 29.5'' • MATTE CARBON",
    name: "SLAM DUNK STEALTH BLACK",
    ballGradient: {
      stop1: "#4a4a4a",
      stop2: "#2d2d2d",
      stop3: "#161616",
      stop4: "#070707",
      ballLineColor: "#cca010",
      lineHighlight: "#fff1b3",
      glowFrom: "#bda12c",
    },
    macroTitle: "CARBON GRIP",
    macroLabel1: "TAC-KOTE",
    macroSuffix1: "MATTE FINISH",
    macroDesc1: "Specialty carbon-treated grain designed to absorb moisture and ensure dry contact on critical defensive plays.",
    macroLabel2: "1.8mm",
    macroSuffix2: "DEEP CHANNEL",
    macroDesc2: "Significantly recessed channels align fingers effortlessly to boost backspin rotation and release consistency.",
    aeroTitle: "STEALTH FLOW",
    aeroLabel1: "0.79",
    aeroSuffix1: "AIR FRICTION",
    aeroLabel2: "31.2",
    aeroSuffix2: "TURBULENCE INDEX",
    aeroDesc: "Specialty moisture-resistant skin limits drag wake development, providing stable flat-axis release transitions.",
    specPebbleVal: "1.8mm",
    specPebbleSuff: "CARBON MATRIX",
    specPebbleGroup: "TACTILE LAYER",
    specElevation: "ELEVATION: 18.2°",
    specAzimuth: "AZIMUTH: 60.5°",
    specCoatingTitle: "Matte-Dry",
    specCoatingLabel: "COATING SPEC",
    specChannelLabel: "AXIAL CHANNELS",
  },
  {
    id: 3,
    wordLeft: "RET",
    wordRight: "RO",
    wordDot: ".",
    price: "$55.00",
    specs: "SIZE: 29.5'' • VINTAGE HERITAGE",
    name: "VINTAGE 1983 LEATHER",
    ballGradient: {
      stop1: "#a35c36",
      stop2: "#7a3f1d",
      stop3: "#522209",
      stop4: "#1e0801",
      ballLineColor: "#110500",
      lineHighlight: "#e5a782",
      glowFrom: "#8c431d",
    },
    macroTitle: "HERITAGE TOUCH",
    macroLabel1: "RAW",
    macroSuffix1: "GENUINE COWHIDE",
    macroDesc1: "Selected vintage pre-conditioned hide that builds custom patina and molds into your unique grip index over time.",
    macroLabel2: "1983",
    macroSuffix2: "CLASSIC SHIELD",
    macroDesc2: "Traditional high-frequency stamp patterns ensure tactile reliability with a responsive classic inner cushion.",
    aeroTitle: "VINTAGE GLIDE",
    aeroLabel1: "0.89",
    aeroSuffix1: "WIND SHEAR RATIO",
    aeroLabel2: "22.4",
    aeroSuffix2: "PRE-SPIN DEVIATION",
    aeroDesc: "Deep-pebbled leather channels increase boundary airflow adhesion, sustaining steady high-arc float patterns.",
    specPebbleVal: "1.5mm",
    specPebbleSuff: "RAW LEATHER PEBBLE",
    specPebbleGroup: "NATURAL GRAIN",
    specElevation: "ELEVATION: 10.4°",
    specAzimuth: "AZIMUTH: 38.6°",
    specCoatingTitle: "Patina-Gel",
    specCoatingLabel: "HERITAGE SPEC",
    specChannelLabel: "CLASSIC STAMP",
  },
  {
    id: 4,
    wordLeft: "CYB",
    wordRight: "EPX",
    wordDot: ".",
    price: "$42.50",
    specs: "SIZE: 29.5'' • NEON COURT LUMEN",
    name: "NIGHTCOURT ELECTRIC NEON",
    ballGradient: {
      stop1: "#40fffc",
      stop2: "#02dfbe",
      stop3: "#028e78",
      stop4: "#003c33",
      ballLineColor: "#ff0088",
      lineHighlight: "#ffd6f0",
      glowFrom: "#00ffe1",
    },
    macroTitle: "LUMEN FRICTION",
    macroLabel1: "UV-GLOW",
    macroSuffix1: "REACTIVE SKIN",
    macroDesc1: "Advanced fluorescent polymer surface highly reactive to ambient light levels and ultraviolet outdoor courts.",
    macroLabel2: "AERO",
    macroSuffix2: "GLOW CHANNEL",
    macroDesc2: "Phosphorescent inset seams emit high contrast guide paths for vision tracking during evening performance sessions.",
    aeroTitle: "NEON STREAM",
    aeroLabel1: "0.83",
    aeroSuffix1: "VECTOR GRADIENT",
    aeroLabel2: "35.8",
    aeroSuffix2: "VELOCITY FREQUENCY",
    aeroDesc: "Fluorescent exterior polymer minimizes crosswind drift vectors, securing precise vector flight curves on court.",
    specPebbleVal: "2.1mm",
    specPebbleSuff: "GLOW PEBBLE CHANNEL",
    specPebbleGroup: "POLYMERIC LENS",
    specElevation: "ELEVATION: 22.1°",
    specAzimuth: "AZIMUTH: 55.4°",
    specCoatingTitle: "Lumen-Cure",
    specCoatingLabel: "COUPLING SPEC",
    specChannelLabel: "FLUORESCENT SEAM",
  },
  {
    id: 5,
    wordLeft: "CHR",
    wordRight: "OME",
    wordDot: ".",
    price: "$64.99",
    specs: "SIZE: 29.5'' • MIRROR LIQUID SILVER",
    name: "CHROME GLOSS SPECULAR",
    ballGradient: {
      stop1: "#ffffff",
      stop2: "#dcdcdc",
      stop3: "#9a9a9a",
      stop4: "#3c3c3c",
      ballLineColor: "#141414",
      lineHighlight: "#ffffff",
      glowFrom: "#ffffff",
    },
    macroTitle: "SPECULAR SHEEN",
    macroLabel1: "95%",
    macroSuffix1: "MIRROR REFLECTIVITY",
    macroDesc1: "Vacuum-metallized silver plating offering extreme liquid brilliance protected by premium clear-coat shields.",
    macroLabel2: "STICKY",
    macroSuffix2: "ADHESIVE GRIP",
    macroDesc2: "Micro-molecular texturing provides amazing hand-surface cohesion to avoid dry hand slips in critical matches.",
    aeroTitle: "LIQUID SLICE",
    aeroLabel1: "0.91",
    aeroSuffix1: "CORONA RESISTANCE",
    aeroLabel2: "19.5",
    aeroSuffix2: "FORCE DEFLECTION",
    aeroDesc: "Specular metallic exterior delivers ultra-smooth wind shedding, creating zero-vibration stable spin vectors.",
    specPebbleVal: "0.8mm",
    specPebbleSuff: "MIRROR SEAM DEPTH",
    specPebbleGroup: "METALLIC CRUST",
    specElevation: "ELEVATION: 08.5°",
    specAzimuth: "AZIMUTH: 29.8°",
    specCoatingTitle: "Mirror-Sheen",
    specCoatingLabel: "REFLECTIVITY SPEC",
    specChannelLabel: "SPECULAR GROOVE",
  },
  {
    id: 6,
    wordLeft: "AUR",
    wordRight: "ORA",
    wordDot: ".",
    price: "$59.99",
    specs: "SIZE: 29.5'' • HOLOGRAPHIC WAVE",
    name: "AURORA NORTHERN REFLECTION",
    ballGradient: {
      stop1: "#ebdfff",
      stop2: "#b270ff",
      stop3: "#731ee3",
      stop4: "#22005c",
      ballLineColor: "#1ad6d6",
      lineHighlight: "#ffffff",
      glowFrom: "#b77cff",
    },
    macroTitle: "WAVE DYNAMICS",
    macroLabel1: "HOLO",
    macroSuffix1: "INTERFERENCE LAYER",
    macroDesc1: "Multi-layered spectrum film shifting colorways gracefully depending on visual angle and court lighting.",
    macroLabel2: "HYDRO",
    macroSuffix2: "MOISTURE SHEATH",
    macroDesc2: "Nanoscale outer grain structures instantly repel sweat drops to safeguard crucial defensive ball handles.",
    aeroTitle: "AURORA PATH",
    aeroLabel1: "0.81",
    aeroSuffix1: "THERMO-FLUX RATIO",
    aeroLabel2: "29.6",
    aeroSuffix2: "DRAFT REVERSION",
    aeroDesc: "Multi-layer spectrum wrap handles heat fluctuations gracefully, protecting constant spin speed under lights.",
    specPebbleVal: "1.4mm",
    specPebbleSuff: "SWEAT SHEATH PEBBLE",
    specPebbleGroup: "SWEAT CONTROL",
    specElevation: "ELEVATION: 14.7°",
    specAzimuth: "AZIMUTH: 48.3°",
    specCoatingTitle: "Thermo-Flux",
    specCoatingLabel: "PROTECTION SPEC",
    specChannelLabel: "SPECTRUM GROOVE",
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('Products');
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isBallHovered, setIsBallHovered] = useState(false);
  const [isCtaHovered, setIsCtaHovered] = useState(false);
  
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // States to facilitate fluid absolute 3D ball routing transitions
  const [scrollTop, setScrollTop] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Scroll sync helper when tabs are clicked in Navbar or controls
  useEffect(() => {
    if (!scrollContainerRef.current) return;
    const height = scrollContainerRef.current.clientHeight;
    if (activeTab === 'Products') {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (activeTab === 'Performance') {
      scrollContainerRef.current.scrollTo({ top: height, behavior: 'smooth' });
    } else if (activeTab === 'Aerodynamics') {
      scrollContainerRef.current.scrollTo({ top: height * 2, behavior: 'smooth' });
    } else if (activeTab === 'Specs') {
      scrollContainerRef.current.scrollTo({ top: height * 3, behavior: 'smooth' });
    } else if (activeTab === 'Defy') {
      scrollContainerRef.current.scrollTo({ top: height * 4, behavior: 'smooth' });
    }
  }, [activeTab]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const top = e.currentTarget.scrollTop;
    const height = e.currentTarget.clientHeight;
    setScrollTop(top);
    if (height > 0) {
      const p = Math.min(1, Math.max(0, top / (height * 4))); // Divided by height * 4 for five snapping sections
      setScrollProgress(p);
      const index = Math.round(top / height);
      if (index === 0 && activeTab !== 'Products') {
        setActiveTab('Products');
      } else if (index === 1 && activeTab !== 'Performance') {
        setActiveTab('Performance');
      } else if (index === 2 && activeTab !== 'Aerodynamics') {
        setActiveTab('Aerodynamics');
      } else if (index === 3 && activeTab !== 'Specs') {
        setActiveTab('Specs');
      } else if (index === 4 && activeTab !== 'Defy') {
        setActiveTab('Defy');
      }
    }
  };

  // E-commerce interactions state
  const [cart, setCart] = useState<{ slide: Slide; quantity: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  // Parallax positions following cursor
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const activeSlide = CAMPAIGN_SLIDES[currentSlideIndex];
  const activeColor = activeSlide?.ballGradient?.glowFrom || '#FF5A00';

  // Framer Motion scroll tracker targeting the custom container
  const { scrollYProgress } = useScroll({ container: scrollContainerRef });

  // Map scrollYProgress such that 0 to 0.75 maps to 0 to 1.0 (the range of sections 1 to 4)
  const primaryScrollProgress = useTransform(scrollYProgress, [0, 0.75, 1], [0, 1, 1]);

  // Wrap the scroll tracker progress in a luxury physics-based spring easing!
  const smoothScrollProgress = useSpring(primaryScrollProgress, {
    stiffness: 85,
    damping: 18,
    mass: 0.2
  });

  // 1. Dynamic scale of the outer container containing the 3D ball across four sections
  const ballSize = useTransform(smoothScrollProgress, (val) => {
    let size = 13;
    if (val <= 0.33) {
      const start = isDesktop ? 13 : 20;
      const end = isDesktop ? 35 : 32;
      size = start + (val / 0.33) * (end - start);
    } else if (val <= 0.67) {
      const start = isDesktop ? 35 : 32;
      const end = isDesktop ? 66 : 56;
      size = start + ((val - 0.33) / 0.34) * (end - start);
    } else {
      const start = isDesktop ? 66 : 56;
      const end = isDesktop ? 21 : 23;
      size = start + ((val - 0.67) / 0.33) * (end - start);
    }
    return `${size}vw`;
  });

  // Calculate high quality responsive inner sizing constraints during growth 
  const ballMinWidth = useTransform(smoothScrollProgress, (val) => {
    let minW = 110;
    if (val <= 0.33) {
      const start = isDesktop ? 110 : 100;
      const end = isDesktop ? 450 : 220;
      minW = start + (val / 0.33) * (end - start);
    } else if (val <= 0.67) {
      const start = isDesktop ? 450 : 220;
      const end = isDesktop ? 960 : 380;
      minW = start + ((val - 0.33) / 0.34) * (end - start);
    } else {
      const start = isDesktop ? 960 : 380;
      const end = isDesktop ? 220 : 135;
      minW = start + ((val - 0.67) / 0.33) * (end - start);
    }
    return `${minW}px`;
  });

  const ballMaxWidth = useTransform(smoothScrollProgress, (val) => {
    let maxW = 215;
    if (val <= 0.33) {
      const start = isDesktop ? 215 : 180;
      const end = isDesktop ? 550 : 280;
      maxW = start + (val / 0.33) * (end - start);
    } else if (val <= 0.67) {
      const start = isDesktop ? 550 : 280;
      const end = isDesktop ? 1150 : 480;
      maxW = start + ((val - 0.33) / 0.34) * (end - start);
    } else {
      const start = isDesktop ? 1150 : 480;
      const end = isDesktop ? 380 : 320;
      maxW = start + ((val - 0.67) / 0.33) * (end - start);
    }
    return `${maxW}px`;
  });

  // 2. Dynamic horizontal positioning (drifts center -> right side -> left side cropped -> center specs)
  const ballLeft = useTransform(smoothScrollProgress, (val) => {
    let baseLeft = 50;
    if (val <= 0.33) {
      const target = isDesktop ? 100 : 85;
      baseLeft = 50 + (val / 0.33) * (target - 50);
    } else if (val <= 0.67) {
      const start = isDesktop ? 100 : 85;
      const end = isDesktop ? 6 : 14;
      baseLeft = start + ((val - 0.33) / 0.34) * (end - start);
    } else {
      const start = isDesktop ? 6 : 14;
      const end = 50;
      baseLeft = start + ((val - 0.67) / 0.33) * (end - start);
    }
    const dampedParallaxX = (1 - val) * parallax.x * 24;
    return `calc(${baseLeft}% + ${dampedParallaxX}px)`;
  });

  // 3. Dynamic vertical positioning (centered, tracking subtle vertical hover parallax)
  const ballTop = useTransform(smoothScrollProgress, (val) => {
    const dampedParallaxY = (1 - val) * parallax.y * 24;
    return `calc(50% + ${dampedParallaxY}px)`;
  });

  // 4. Staggered Text elements immersion in Section 2 (Metrics) with fade outs as you scroll down
  const textHeaderOpacity = useTransform(smoothScrollProgress, [0.08, 0.23, 0.43, 0.53], [0, 1, 1, 0]);
  const textHeaderY = useTransform(smoothScrollProgress, [0.08, 0.23, 0.43, 0.53], [30, 0, 0, -30]);
  const textHeaderBlur = useTransform(smoothScrollProgress, [0.08, 0.23, 0.43, 0.53], ["blur(12px)", "blur(0px)", "blur(0px)", "blur(12px)"]);

  const textTitleOpacity = useTransform(smoothScrollProgress, [0.12, 0.28, 0.42, 0.51], [0, 1, 1, 0]);
  const textTitleY = useTransform(smoothScrollProgress, [0.12, 0.28, 0.42, 0.51], [42, 0, 0, -42]);
  const textTitleBlur = useTransform(smoothScrollProgress, [0.12, 0.28, 0.42, 0.51], ["blur(15px)", "blur(0px)", "blur(0px)", "blur(15px)"]);

  const textSpec1Opacity = useTransform(smoothScrollProgress, [0.16, 0.32, 0.41, 0.49], [0, 1, 1, 0]);
  const textSpec1Y = useTransform(smoothScrollProgress, [0.16, 0.32, 0.41, 0.49], [55, 0, 0, -55]);
  const textSpec1Blur = useTransform(smoothScrollProgress, [0.16, 0.32, 0.41, 0.49], ["blur(10px)", "blur(0px)", "blur(0px)", "blur(10px)"]);

  const textSpec2Opacity = useTransform(smoothScrollProgress, [0.20, 0.34, 0.41, 0.48], [0, 1, 1, 0]);
  const textSpec2Y = useTransform(smoothScrollProgress, [0.20, 0.34, 0.41, 0.48], [60, 0, 0, -60]);
  const textSpec2Blur = useTransform(smoothScrollProgress, [0.20, 0.34, 0.41, 0.48], ["blur(10px)", "blur(0px)", "blur(0px)", "blur(10px)"]);

  // 5. Staggered Text elements immersion in Section 3 (Aerodynamics) with fade ins and outs
  const aeroHeaderOpacity = useTransform(smoothScrollProgress, [0.43, 0.55, 0.77, 0.88], [0, 1, 1, 0]);
  const aeroHeaderY = useTransform(smoothScrollProgress, [0.43, 0.55, 0.77, 0.88], [30, 0, 0, -30]);
  const aeroHeaderBlur = useTransform(smoothScrollProgress, [0.43, 0.55, 0.77, 0.88], ["blur(10px)", "blur(0px)", "blur(0px)", "blur(10px)"]);

  const aeroTitleOpacity = useTransform(smoothScrollProgress, [0.48, 0.60, 0.75, 0.86], [0, 1, 1, 0]);
  const aeroTitleY = useTransform(smoothScrollProgress, [0.48, 0.60, 0.75, 0.86], [35, 0, 0, -35]);
  const aeroTitleBlur = useTransform(smoothScrollProgress, [0.48, 0.60, 0.75, 0.86], ["blur(12px)", "blur(0px)", "blur(0px)", "blur(12px)"]);

  const aeroSpec1Opacity = useTransform(smoothScrollProgress, [0.52, 0.64, 0.73, 0.84], [0, 1, 1, 0]);
  const aeroSpec1Y = useTransform(smoothScrollProgress, [0.52, 0.64, 0.73, 0.84], [40, 0, 0, -40]);
  const aeroSpec1Blur = useTransform(smoothScrollProgress, [0.52, 0.64, 0.73, 0.84], ["blur(8px)", "blur(0px)", "blur(0px)", "blur(8px)"]);

  const aeroSpec2Opacity = useTransform(smoothScrollProgress, [0.56, 0.68, 0.73, 0.82], [0, 1, 1, 0]);
  const aeroSpec2Y = useTransform(smoothScrollProgress, [0.56, 0.68, 0.73, 0.82], [45, 0, 0, -45]);
  const aeroSpec2Blur = useTransform(smoothScrollProgress, [0.56, 0.68, 0.73, 0.82], ["blur(8px)", "blur(0px)", "blur(0px)", "blur(8px)"]);

  const aeroDescOpacity = useTransform(smoothScrollProgress, [0.58, 0.70, 0.74, 0.80], [0, 1, 1, 0]);
  const aeroDescY = useTransform(smoothScrollProgress, [0.58, 0.70, 0.74, 0.80], [30, 0, 0, -30]);
  const aeroDescBlur = useTransform(smoothScrollProgress, [0.58, 0.70, 0.74, 0.80], ["blur(8px)", "blur(0px)", "blur(0px)", "blur(8px)"]);

  // 6. Staggered Text & element immersion in Section 4 (Specs) with fade ins
  const specFadeOpacity = useTransform(smoothScrollProgress, [0.77, 0.95], [0, 1]);
  const specFadeY = useTransform(smoothScrollProgress, [0.77, 0.95], [30, 0]);
  const specFadeBlur = useTransform(smoothScrollProgress, [0.77, 0.95], ["blur(10px)", "blur(0px)"]);

  // Mouse move handler for Parallax coordinate feedback
  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    // Normalized coordinates from -0.5 to 0.5
    const x = (clientX - innerWidth / 2) / innerWidth;
    const y = (clientY - innerHeight / 2) / innerHeight;
    setParallax({ x, y });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  // Next and Prev handlers with looping
  const handleNext = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % CAMPAIGN_SLIDES.length);
  };

  const handlePrev = () => {
    setCurrentSlideIndex((prev) => (prev - 1 + CAMPAIGN_SLIDES.length) % CAMPAIGN_SLIDES.length);
  };

  // Shopping Bag Actions
  const handleAddToCart = () => {
    setCart((prev) => {
      const existing = prev.find((item) => item.slide.id === activeSlide.id);
      if (existing) {
        return prev.map((item) =>
          item.slide.id === activeSlide.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { slide: activeSlide, quantity: 1 }];
    });

    // Display beautiful temporary premium pop-up feedback
    setNotification(`ADDED "${activeSlide.name}" TO BAG`);
  };

  // Auto-dismiss product notifications
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const totalCartItems = cart.reduce((accum, item) => accum + item.quantity, 0);
  const totalCartPrice = cart.reduce((accum, item) => {
    const numeric = parseFloat(item.slide.price.replace('$', ''));
    return accum + (numeric * item.quantity);
  }, 0);

  const handleRemoveCartItem = (id: number) => {
    setCart((prev) => prev.filter((item) => item.slide.id !== id));
  };

  return (
    <div 
      className="w-full min-h-screen flex items-center justify-center p-3 sm:p-4 md:p-6 lg:p-7 relative select-none overflow-hidden transition-all duration-1000 ease-out"
      style={{ backgroundColor: activeColor }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* 1. Giant Outer Background Highlights/Grids */}
      <div 
        className="absolute inset-0 pointer-events-none transition-all duration-1000 ease-out" 
        style={{
          background: `radial-gradient(circle, ${activeColor}33 0%, ${activeColor}77 50%, #000000 100%)`,
          opacity: 0.85
        }}
      />
      <div className="absolute bottom-5 left-8 font-display text-[70px] uppercase font-black text-[#ffffff]/10 tracking-widest pointer-events-none select-none hidden md:block">
        CAMPAIGN &apos;26 // SL_DUNK
      </div>

      {/* 2. Primary Luxury Responsive Container Bezel with very large border radius (30-40px) */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="w-full h-[95vh] min-h-[550px] max-h-[1080px] bg-[#050505] rounded-[28px] xs:rounded-[34px] md:rounded-[42px] border border-white/5 relative overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.85)] z-10 flex flex-col justify-between"
      >
        {/* Subtle Ambient Studio Background Vignette inside the card */}
        <div className="absolute inset-0 bg-radial from-transparent via-[#050505]/40 to-[#020202] pointer-events-none z-0" />
        
        {/* Deep centered radial dark lighting accentuating the spherical products */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
          <div className="w-[80vw] h-[80vw] bg-radial from-white/[0.015] to-transparent rounded-full blur-3xl" />
        </div>

        {/* Dynamic Persistent 3D Overlay Basketball System */}
        <motion.div
          id="persistent-overlay-ball"
          className="absolute z-20 pointer-events-auto cursor-grab active:cursor-grabbing"
          style={{
            left: ballLeft,
            top: ballTop,
            x: '-50%',
            y: '-50%',
            width: ballSize,
            height: ballSize,
            minWidth: ballMinWidth,
            minHeight: ballMinWidth,
            maxWidth: ballMaxWidth,
            maxHeight: ballMaxWidth,
            opacity: useTransform(scrollYProgress, [0.75, 0.82], [1, 0]),
            scale: useTransform(scrollYProgress, [0.75, 0.85], [1, 0]),
            pointerEvents: scrollProgress > 0.8 ? 'none' : 'auto',
          }}
        >
          <motion.div
            className="w-full h-full relative"
            animate={activeTab === 'Specs' ? {
              y: [0, -8, 0]
            } : {
              y: 0
            }}
            transition={{
              repeat: Infinity,
              duration: 2.8,
              ease: "easeInOut"
            }}
          >
            <SVGBasketball 
              isHovered={isBallHovered} 
              setIsHovered={setIsBallHovered} 
              gradient={activeSlide.ballGradient}
              slideId={activeSlide.id}
              isMacro={scrollProgress > 0.15 && scrollProgress < 0.82}
            />

            {/* Finer grey tracking dot on the ball's center meridian for Section 4 replication */}
            {activeTab === 'Specs' && (
              <motion.div 
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="absolute left-[47.2%] top-[47.6%] -translate-x-1/2 -translate-y-1/2 w-[10%] h-[10%] rounded-full bg-[#9da1af] border-[1.5px] border-neutral-800 shadow-[inset_0_2px_4px_rgba(255,255,255,0.45),0_2px_4px_rgba(0,0,0,0.5)] z-20 pointer-events-none"
              />
            )}
          </motion.div>
        </motion.div>

        {/* 3. Navigation Header Module */}
        <div className="w-full flex-shrink-0 relative z-50">
          <motion.div
            animate={{
              y: activeTab === 'Products' ? 0 : -100,
              opacity: activeTab === 'Products' ? 1 : 0,
            }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{
              pointerEvents: activeTab === 'Products' ? 'auto' : 'none',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
            }}
          >
            <Navbar 
              activeTab={activeTab} 
              setActiveTab={setActiveTab} 
              onCartClick={() => setIsCartOpen(true)}
              cartCount={totalCartItems}
              accentColor={activeColor}
            />
          </motion.div>
          {/* Static placeholder to maintain perfect height stability during scroll snaps */}
          <div className="h-[80px] md:h-[96px] w-full pointer-events-none" />
        </div>

        {/* 4. Scrollable Multi-Section Snap Layout */}
        <div 
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="w-full flex-1 overflow-y-auto snap-y snap-mandatory scroll-smooth scrollbar-none relative z-10"
        >
          {/* ========================================================= */}
          {/* SECTION 1: HERO OVERVIEW                                  */}
          {/* ========================================================= */}
          <div className="w-full h-full shrink-0 snap-start relative flex flex-col justify-between overflow-hidden">
            {/* Cinematic Typography & Basketball Interaction Center Stage */}
            <div className="w-full flex-1 flex items-center justify-center relative overflow-hidden px-4 select-none">
              {/* Linked Inline Word and Ball Layout with refined Parallax offset */}
              <motion.div 
                className="flex items-center justify-center w-full z-10 select-none"
                animate={{
                  x: parallax.x * -16,
                  y: parallax.y * -16,
                }}
                transition={{ type: "spring", stiffness: 150, damping: 25 }}
              >
                <div className="flex items-center justify-center font-display font-black leading-none text-[#5A5A5A] text-[18vw] xs:text-[17vw] select-none w-full text-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSlideIndex}
                      className="flex items-center justify-center w-full uppercase"
                    >
                      {/* Left Letters - Slide up from downwards with blur delay */}
                      <motion.span 
                        initial={{ y: 150, opacity: 0, filter: 'blur(20px)' }}
                        animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                        exit={{ y: -120, opacity: 0, filter: 'blur(15px)' }}
                        transition={{ 
                          duration: 0.7, 
                          ease: [0.16, 1, 0.3, 1],
                          delay: 0.14
                        }}
                        className="text-[#5A5A5A] drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)]"
                      >
                        {activeSlide.wordLeft}
                      </motion.span>
                      
                      {/* The zero-gravity centering visual spacer for the active persistent 3D ball */}
                      <div 
                        className="mx-3 sm:mx-4 md:mx-6 lg:mx-8 relative z-20 flex items-center justify-center shrink-0 pointer-events-none"
                        style={{
                          width: isDesktop ? '13vw' : '20vw',
                          height: isDesktop ? '13vw' : '20vw',
                          minWidth: isDesktop ? '110px' : '100px',
                          minHeight: isDesktop ? '110px' : '100px',
                          maxWidth: isDesktop ? '215px' : '180px',
                          maxHeight: isDesktop ? '215px' : '180px',
                        }}
                      />
                      
                      {/* Right Letters - Slide up from downwards with blur delay */}
                      <motion.span 
                        initial={{ y: 150, opacity: 0, filter: 'blur(20px)' }}
                        animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                        exit={{ y: -120, opacity: 0, filter: 'blur(15px)' }}
                        transition={{ 
                          duration: 0.7, 
                          ease: [0.16, 1, 0.3, 1],
                          delay: 0.14
                        }}
                        className="text-[#5A5A5A] drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)] flex items-baseline"
                      >
                        {activeSlide.wordRight}
                        {/* Dot Detail */}
                        <span 
                          className="ml-[0.5vw] transition-all duration-500"
                          style={{ 
                            color: activeColor, 
                            filter: `drop-shadow(0px 0px 12px ${activeColor}88)` 
                          }}
                        >
                          {activeSlide.wordDot}
                        </span>
                      </motion.span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>

            {/* Layout Accents mapped beautifully inside Section 1 */}
            <PromoVideo />
            <BottomLeftPrice price={activeSlide.price} specs={activeSlide.specs} accentColor={activeColor} />
            <CenterCTA 
              onAddToCart={handleAddToCart}
              isHovered={isCtaHovered}
              setIsHovered={setIsCtaHovered}
              accentColor={activeColor}
            />
            <RightSidebarControls 
              currentSlide={activeSlide.id}
              totalSlides={CAMPAIGN_SLIDES.length}
              onNext={handleNext}
              onPrev={handlePrev}
              accentColor={activeColor}
            />

            {/* Glowing Scroll Down Helper Arrow */}
            <div 
              onClick={() => {
                if (scrollContainerRef.current) {
                  scrollContainerRef.current.scrollTo({
                    top: scrollContainerRef.current.clientHeight,
                    behavior: 'smooth'
                  });
                }
              }}
              className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer group text-white/40 hover:text-white transition-colors duration-300 z-40"
            >
              <span className="font-mono text-[9px] tracking-[0.25em] font-black text-neutral-500 group-hover:text-white transition-all">
                SCROLL FOR CORE DETAILS
              </span>
              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              >
                <ChevronDown className="w-4 h-4 transition-colors duration-500" style={{ color: activeColor }} />
              </motion.div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* SECTION 2: PERFORMANCE METRICS                            */}
          {/* ========================================================= */}
          <div className="w-full h-full shrink-0 snap-start relative flex bg-[#050505] overflow-hidden">
            {/* 3-Column subtle vertical design separators as seen in target image */}
            <div className="absolute inset-0 flex pointer-events-none z-0">
              <div className="w-1/3 h-full border-r border-white/[0.03]" />
              <div className="w-1/3 h-full border-r transition-colors duration-500" style={{ borderColor: `${activeColor}1a` }} />
              <div className="w-1/3 h-full" />
            </div>

            {/* Left 2/3 Column Layout: Animated metrics specifications text block */}
            <div className="w-full lg:w-2/3 h-full z-10 flex flex-col justify-between px-6 py-6 md:px-16 md:py-12 relative">
              
              {/* Upper Details block */}
              <div className="space-y-6 md:space-y-10 my-auto">
                
                {/* Metric section head detail */}
                <motion.div 
                  className="flex items-center gap-2 transition-colors duration-500"
                  style={{
                    opacity: textHeaderOpacity,
                    y: textHeaderY,
                    filter: textHeaderBlur,
                    color: activeColor
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full animate-pulse transition-colors duration-500" style={{ backgroundColor: activeColor }} />
                  <span className="font-mono text-[10px] tracking-[0.3em] font-black uppercase" style={{ color: activeColor }}>
                    PERFORMANCE METRICS
                  </span>
                </motion.div>

                {/* Animated Slide dynamic metrics */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${currentSlideIndex}-macro-spec`}
                    initial={{ opacity: 0, y: 40, filter: 'blur(15px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -30, filter: 'blur(10px)' }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-8 md:space-y-12"
                  >
                    <motion.h2 
                      style={{
                        opacity: textTitleOpacity,
                        y: textTitleY,
                        filter: textTitleBlur
                      }}
                      className="font-display text-[45px] sm:text-[60px] md:text-[76px] lg:text-[88px] font-black leading-[0.85] text-white uppercase tracking-tight"
                    >
                      {activeSlide.macroTitle}
                    </motion.h2>

                    <div className="space-y-8 md:space-y-10 max-w-lg">
                      {/* Dynamic Detail Spec 1 */}
                      <motion.div 
                        style={{
                          opacity: textSpec1Opacity,
                          y: textSpec1Y,
                          filter: textSpec1Blur
                        }}
                        className="space-y-2.5 border-l-2 border-white/5 pl-5 transition-all duration-300"
                        onMouseEnter={(e) => { e.currentTarget.style.borderColor = activeColor; }}
                        onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)'; }}
                      >
                        <div className="flex items-baseline gap-3.5">
                          <span className="font-sans font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
                            {activeSlide.macroLabel1}
                          </span>
                          <span className="font-sans text-[10px] md:text-[11px] font-black tracking-widest uppercase transition-colors duration-500" style={{ color: activeColor }}>
                            {activeSlide.macroSuffix1}
                          </span>
                        </div>
                        <p className="font-sans text-xs md:text-sm text-neutral-400 leading-relaxed font-light">
                          {activeSlide.macroDesc1}
                        </p>
                      </motion.div>

                      {/* Dynamic Detail Spec 2 */}
                      <motion.div 
                        style={{
                          opacity: textSpec2Opacity,
                          y: textSpec2Y,
                          filter: textSpec2Blur
                        }}
                        className="space-y-2.5 border-l-2 border-white/5 pl-5 transition-all duration-300"
                        onMouseEnter={(e) => { e.currentTarget.style.borderColor = activeColor; }}
                        onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)'; }}
                      >
                        <div className="flex items-baseline gap-3.5">
                          <span className="font-sans font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
                            {activeSlide.macroLabel2}
                          </span>
                          <span className="font-sans text-[10px] md:text-[11px] font-black tracking-widest uppercase transition-colors duration-500" style={{ color: activeColor }}>
                            {activeSlide.macroSuffix2}
                          </span>
                        </div>
                        <p className="font-sans text-xs md:text-sm text-[#a3a3a3] leading-relaxed font-light">
                          {activeSlide.macroDesc2}
                        </p>
                      </motion.div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Humid localization details at bottom left */}
              <div className="font-mono text-[10px] font-bold text-neutral-700 select-none uppercase">
                Ru
              </div>
            </div>

            {/* Vertical Center Dot Indicator over the middle line */}
            <div className="absolute left-[66.6%] top-1/2 -translate-y-1/2 -translate-x-1/2 z-30 hidden lg:flex items-center justify-center pointer-events-none">
              <div 
                className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center transition-all duration-500"
                style={{ boxShadow: `0 0 20px ${activeColor}55` }}
              >
                <div className="w-2.5 h-2.5 rounded-full bg-white" />
              </div>
            </div>

            {/* Right Half Column Visual Padding layout */}
            <div className="absolute top-0 right-0 w-full lg:w-[45%] h-full z-10 pointer-events-none overflow-hidden" />

            {/* Bidirectional scroll navigation indicators */}
            <div 
              onClick={() => {
                if (scrollContainerRef.current) {
                  scrollContainerRef.current.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                  });
                }
              }}
              className="absolute top-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer group text-white/40 hover:text-white transition-colors duration-300 z-40"
            >
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              >
                <ChevronUp className="w-4 h-4 transition-colors duration-500" style={{ color: activeColor }} />
              </motion.div>
              <span className="font-mono text-[9px] tracking-[0.25em] font-black text-neutral-500 group-hover:text-white transition-all uppercase">
                BACK TO OVERVIEW
              </span>
            </div>

            <div 
              onClick={() => {
                if (scrollContainerRef.current) {
                  const height = scrollContainerRef.current.clientHeight;
                  scrollContainerRef.current.scrollTo({
                    top: height * 2,
                    behavior: 'smooth'
                  });
                }
              }}
              className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer group text-white/40 hover:text-white transition-colors duration-300 z-40 uppercase"
            >
              <span className="font-mono text-[9px] tracking-[0.25em] font-black text-neutral-500 group-hover:text-white transition-all">
                SCROLL FOR AERODYNAMICS
              </span>
              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              >
                <ChevronDown className="w-4 h-4 transition-colors duration-500" style={{ color: activeColor }} />
              </motion.div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* SECTION 3: AERODYNAMICS (PERFECT FLIGHT)                   */}
          {/* ========================================================= */}
          <div className="w-full h-full shrink-0 snap-start relative flex bg-[#050505] overflow-hidden">
            {/* High-fidelity aerodynamic orbit grids centering around the ball */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-20">
              <svg className="w-full h-full text-white/40" fill="none">
                {/* Concentric dashed arcs centering around the ball's center position (approx 6% left) */}
                <circle cx="6%" cy="50%" r="20%" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
                <circle cx="6%" cy="50%" r="32%" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
                <circle cx="6%" cy="50%" r="44%" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
                <circle cx="6%" cy="50%" r="56%" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
                <circle cx="6%" cy="50%" r="68%" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
                <circle cx="6%" cy="50%" r="80%" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
                <circle cx="6%" cy="50%" r="92%" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
                <circle cx="6%" cy="50%" r="104%" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
              </svg>
            </div>

            {/* High tech structural design axes */}
            <div className="absolute inset-0 flex pointer-events-none z-0">
              <div className="w-1/3 h-full border-r border-white/[0.02]" />
              <div className="w-1/3 h-full border-r transition-colors duration-500" style={{ borderColor: `${activeColor}0D` }} />
              <div className="w-1/3 h-full" />
            </div>

            {/* Absolute positioning trajectory helper dot shown in reference layout */}
            <div className="absolute top-[28%] left-[63%] w-5 h-5 rounded-full bg-[#3e3e3e]/40 backdrop-blur-md border border-white/5 shadow-inner hidden md:block z-10" />

            {/* Left Balance padding - reserves viewport section for the humongous cropped 3D basketball */}
            <div className="w-0 lg:w-[45%] h-full z-10 pointer-events-none" />

            {/* Right Column Details Layout: Aerodynamics specs matching layout exactly */}
            <div className="w-full lg:w-[55%] h-full z-10 flex flex-col justify-between px-6 py-6 md:px-16 md:py-12 relative text-right items-end my-auto">
              
              <div className="space-y-6 md:space-y-10 my-auto text-right flex flex-col items-end max-w-xl">
                
                {/* AERODYNAMICS upper outlined pill label */}
                <motion.div 
                  style={{
                    opacity: aeroHeaderOpacity,
                    y: aeroHeaderY,
                    filter: aeroHeaderBlur
                  }}
                  className="px-3.5 py-1 rounded-full border border-white/10 flex items-center justify-center bg-black/45"
                >
                  <span className="font-mono text-[9px] tracking-[0.25em] font-black text-[#a3a3a3] uppercase">
                    AERODYNAMICS
                  </span>
                </motion.div>

                {/* Animated Slide dynamics text */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${currentSlideIndex}-aero-metrics`}
                    initial={{ opacity: 0, y: 35, filter: 'blur(12px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -25, filter: 'blur(10px)' }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-8 md:space-y-12 flex flex-col items-end text-right"
                  >
                    {/* Header compact display title */}
                    <motion.h2 
                      style={{
                        opacity: aeroTitleOpacity,
                        y: aeroTitleY,
                        filter: aeroTitleBlur
                      }}
                      className="font-display text-[45px] sm:text-[60px] md:text-[76px] lg:text-[88px] font-black leading-[0.85] text-white uppercase tracking-tight text-right text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-400"
                    >
                      {activeSlide.aeroTitle}
                    </motion.h2>

                    {/* Concentric targets with line metrics */}
                    <div className="space-y-6 md:space-y-8 min-w-[280px]">
                      
                      {/* Numeric Target Row 1 */}
                      <motion.div 
                        style={{
                          opacity: aeroSpec1Opacity,
                          y: aeroSpec1Y,
                          filter: aeroSpec1Blur
                        }}
                        className="flex items-center justify-end gap-5 cursor-pointer"
                        onMouseEnter={(e) => {
                          const s = e.currentTarget.querySelector('.suffix-1') as HTMLElement;
                          const r = e.currentTarget.querySelector('.ring-1') as HTMLElement;
                          const d = e.currentTarget.querySelector('.dot-1') as HTMLElement;
                          if (s) s.style.color = activeColor;
                          if (r) r.style.borderColor = activeColor;
                          if (d) d.style.backgroundColor = activeColor;
                        }}
                        onMouseLeave={(e) => {
                          const s = e.currentTarget.querySelector('.suffix-1') as HTMLElement;
                          const r = e.currentTarget.querySelector('.ring-1') as HTMLElement;
                          const d = e.currentTarget.querySelector('.dot-1') as HTMLElement;
                          if (s) s.style.color = '';
                          if (r) r.style.borderColor = '';
                          if (d) d.style.backgroundColor = '';
                        }}
                      >
                        <div className="text-right">
                          <div className="font-sans font-black text-4xl sm:text-5xl text-white tracking-tight">
                            {activeSlide.aeroLabel1}
                          </div>
                          <div className="font-mono text-[9px] font-black text-neutral-500 tracking-wider uppercase mt-0.5 suffix-1 transition-colors duration-300">
                            {activeSlide.aeroSuffix1}
                          </div>
                        </div>
                        {/* Target ring icon with dot */}
                        <div className="w-[32px] h-[32px] rounded-full border border-white/10 ring-1 flex items-center justify-center shrink-0 transition-all duration-350">
                          <div className="w-1.5 h-1.5 rounded-full bg-white dot-1 transition-colors duration-300" />
                        </div>
                      </motion.div>

                      {/* Numeric Target Row 2 */}
                      <motion.div 
                        style={{
                          opacity: aeroSpec2Opacity,
                          y: aeroSpec2Y,
                          filter: aeroSpec2Blur
                        }}
                        className="flex items-center justify-end gap-5 cursor-pointer"
                        onMouseEnter={(e) => {
                          const s = e.currentTarget.querySelector('.suffix-2') as HTMLElement;
                          const r = e.currentTarget.querySelector('.ring-2') as HTMLElement;
                          const d = e.currentTarget.querySelector('.dot-2') as HTMLElement;
                          if (s) s.style.color = activeColor;
                          if (r) r.style.borderColor = activeColor;
                          if (d) d.style.backgroundColor = activeColor;
                        }}
                        onMouseLeave={(e) => {
                          const s = e.currentTarget.querySelector('.suffix-2') as HTMLElement;
                          const r = e.currentTarget.querySelector('.ring-2') as HTMLElement;
                          const d = e.currentTarget.querySelector('.dot-2') as HTMLElement;
                          if (s) s.style.color = '';
                          if (r) r.style.borderColor = '';
                          if (d) d.style.backgroundColor = '';
                        }}
                      >
                        <div className="text-right">
                          <div className="font-sans font-black text-4xl sm:text-5xl text-white tracking-tight">
                            {activeSlide.aeroLabel2}
                          </div>
                          <div className="font-mono text-[9px] font-black text-neutral-500 tracking-wider uppercase mt-0.5 suffix-2 transition-colors duration-300">
                            {activeSlide.aeroSuffix2}
                          </div>
                        </div>
                        {/* Target ring icon with dot */}
                        <div className="w-[32px] h-[32px] rounded-full border border-white/10 ring-2 flex items-center justify-center shrink-0 transition-all duration-350">
                          <div className="w-1.5 h-1.5 rounded-full bg-white dot-2 transition-colors duration-300" />
                        </div>
                      </motion.div>

                    </div>

                    {/* Symmetrical flight path desc matching image */}
                    <motion.p 
                      style={{
                        opacity: aeroDescOpacity,
                        y: aeroDescY,
                        filter: aeroDescBlur
                      }}
                      className="font-sans text-xs md:text-sm text-[#8a8a8a] leading-relaxed font-light text-right max-w-sm mt-2"
                    >
                      {activeSlide.aeroDesc}
                    </motion.p>

                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Back to Performance indicators at top of section 3 */}
              <button 
                id="btn-return-performance"
                onClick={() => {
                  if (scrollContainerRef.current) {
                    const height = scrollContainerRef.current.clientHeight;
                    scrollContainerRef.current.scrollTo({
                      top: height,
                      behavior: 'smooth'
                    });
                  }
                }}
                className="absolute top-[20px] left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer group text-white/40 hover:text-white transition-colors duration-300 z-40 whitespace-nowrap"
              >
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
                >
                  <ChevronUp className="w-4 h-4 transition-colors duration-500" style={{ color: activeColor }} />
                </motion.div>
                <span className="font-mono text-[9px] tracking-[0.25em] font-black text-neutral-500 group-hover:text-white transition-all">
                  PERFORMANCE SPECS
                </span>
              </button>

              {/* Scroll down to section 4 specs at bottom of section 3 */}
              <button 
                id="btn-advance-specs"
                onClick={() => {
                  if (scrollContainerRef.current) {
                    const height = scrollContainerRef.current.clientHeight;
                    scrollContainerRef.current.scrollTo({
                      top: height * 3,
                      behavior: 'smooth'
                    });
                  }
                }}
                className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer group text-white/40 hover:text-white transition-colors duration-300 z-40 whitespace-nowrap uppercase"
              >
                <span className="font-mono text-[9px] tracking-[0.25em] font-black text-neutral-500 group-hover:text-white transition-all">
                  DETAILED SPECIFICATIONS
                </span>
                <motion.div
                  animate={{ y: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
                >
                  <ChevronDown className="w-4 h-4 transition-colors duration-500" style={{ color: activeColor }} />
                </motion.div>
              </button>

            </div>
          </div>

          {/* ========================================================= */}
          {/* SECTION 4: THE CHAMPION (EXACT REPLICA)                  */}
          {/* ========================================================= */}
          <div className="w-full h-full shrink-0 snap-start relative flex bg-[#030303] overflow-hidden select-none">
            
            {/* Ambient background spherical radial spotlight behind the floating ball & podium */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
              <div className="w-[100vw] h-[100vw] sm:w-[80vw] sm:h-[80vw] bg-radial from-white/[0.024] to-transparent rounded-full blur-[110px]" />
            </div>

            {/* Background 3D pedestal of stacked metallic cylinders */}
            <div className="absolute bottom-[-10px] md:bottom-[-20px] left-1/2 -translate-x-1/2 w-[118vw] sm:w-[94vw] md:w-[85vw] max-w-[750px] pointer-events-none z-10 flex justify-center items-end">
              <svg viewBox="0 0 800 450" className="w-full h-auto text-white" fill="none">
                <defs>
                  {/* High fidelity metallic reflections linear gradient with vertical shines */}
                  <linearGradient id="podiumGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#040506" />
                    <stop offset="12%" stopColor="#101114" />
                    <stop offset="28%" stopColor="#21242b" />
                    <stop offset="42%" stopColor="#3b404c" />
                    <stop offset="50%" stopColor="#1a1b20" />
                    <stop offset="68%" stopColor="#0d0e10" />
                    <stop offset="81%" stopColor="#484f5c" /> {/* Major specular shine curve */}
                    <stop offset="88%" stopColor="#191b20" />
                    <stop offset="100%" stopColor="#040506" />
                  </linearGradient>

                  {/* Elite neon white top rim glow effect */}
                  <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="4.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>

                  {/* Deep shadows between tiers */}
                  <radialGradient id="vignetteShadow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(0,0,0,0.85)" />
                    <stop offset="100%" stopColor="rgba(0,0,0,0)" />
                  </radialGradient>
                </defs>

                {/* Ambient drop shadow under podium */}
                <ellipse cx="400" cy="380" rx="340" ry="70" fill="url(#vignetteShadow)" className="opacity-95" />

                {/* TIER 3: BOTTOMMOST LARGEST metallic cylinder */}
                <path d="M 40,290 A 360,54 0 0,0 760,290 L 760,450 L 40,450 Z" fill="url(#podiumGrad)" />
                <ellipse cx="400" cy="290" rx="360" ry="54" stroke="rgba(255,255,255,0.06)" strokeWidth="1" fill="#08080a" />

                {/* TIER 2: MIDDLE metallic cylinder */}
                <path d="M 152,212 A 248,38 0 0,0 648,212 L 648,300 A 248,38 0 0,1 152,300 Z" fill="url(#podiumGrad)" />
                <ellipse cx="400" cy="212" rx="248" ry="38" stroke="rgba(255,255,255,0.11)" strokeWidth="1.2" fill="#0b0c0e" />

                {/* TIER 1: TOPMOST HERO metallic cylinder */}
                <path d="M 252,142 A 148,24 0 0,0 548,142 L 548,220 A 148,24 0 0,1 252,220 Z" fill="url(#podiumGrad)" />
                <ellipse cx="400" cy="142" rx="148" ry="24" fill="#0d0e11" />

                {/* Glowing neon white top border ring */}
                <ellipse cx="400" cy="142" rx="146" ry="23.5" stroke="#ffffff" strokeWidth="2.5" className="opacity-40" />
                <ellipse cx="400" cy="142" rx="146" ry="23.5" stroke="#ffffff" strokeWidth="1.2" filter="url(#neonGlow)" />
              </svg>
            </div>

            {/* Foreground elements */}
            <div className="absolute inset-0 w-full h-full z-15 flex flex-col justify-between p-6 sm:p-12 md:p-16">
              
              {/* Center Top Headline Title Block */}
              <motion.div 
                style={{
                  opacity: specFadeOpacity,
                  y: useTransform(smoothScrollProgress, [0.77, 0.95], [20, 0])
                }}
                className="w-full flex flex-col items-center justify-center text-center mt-3 sm:mt-5 select-none"
              >
                <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.45em] text-[#a3a3a3] font-extrabold uppercase leading-none opacity-85">
                  LIMITED EDITION
                </span>
                <h2 className="font-sans text-[44px] xs:text-[54px] sm:text-[68px] md:text-[84px] font-[900] tracking-wider text-white uppercase text-center mt-2.5 font-display scale-y-110 leading-none">
                  THE CHAMPION
                </h2>
              </motion.div>

              {/* Middle Section: Side Columns for Desktop / Responsive layouts */}
              <div className="flex-1 w-full flex flex-row justify-between items-center px-1 xs:px-3 sm:px-8 md:px-12 pointer-events-none">
                
                {/* Left Side Column */}
                <motion.div 
                  style={{
                    opacity: specFadeOpacity,
                    x: useTransform(smoothScrollProgress, [0.77, 0.95], [-30, 0]),
                    filter: specFadeBlur
                  }}
                  className="flex flex-col items-start text-left max-w-[26%] xs:max-w-[28%] sm:max-w-[30%] lg:max-w-[280px] pointer-events-auto self-center md:mt-2"
                >
                  <span className="font-mono text-[8.5px] xs:text-[9.5px] sm:text-[10px] tracking-[0.25em] font-black uppercase transition-colors duration-500" style={{ color: activeColor }}>
                    RANK 01
                  </span>
                  <h3 className="font-sans text-sm xs:text-base sm:text-xl md:text-2xl font-extrabold text-white mt-1 leading-none tracking-tight">
                    Elite Tier
                  </h3>
                  <p className="font-sans text-[10px] xs:text-[11px] sm:text-xs md:text-[13px] text-neutral-400 mt-2 sm:mt-2.5 leading-relaxed">
                    Constructed for the highest level of competition.
                  </p>
                </motion.div>

                {/* Right Side Column */}
                <motion.div 
                  style={{
                    opacity: specFadeOpacity,
                    x: useTransform(smoothScrollProgress, [0.77, 0.95], [30, 0]),
                    filter: specFadeBlur
                  }}
                  className="flex flex-col items-end text-right max-w-[26%] xs:max-w-[28%] sm:max-w-[30%] lg:max-w-[280px] justify-self-end pointer-events-auto self-center md:mt-2"
                >
                  <span className="font-mono text-[8.5px] xs:text-[9.5px] sm:text-[10px] tracking-[0.25em] font-black uppercase transition-colors duration-500" style={{ color: activeColor }}>
                    CERTIFIED
                  </span>
                  <h3 className="font-sans text-sm xs:text-base sm:text-xl md:text-2xl font-extrabold text-white mt-1 leading-none tracking-tight">
                    Gold Standard
                  </h3>
                  <p className="font-sans text-[10px] xs:text-[11px] sm:text-xs md:text-[13px] text-neutral-400 mt-2 sm:mt-2.5 leading-relaxed">
                    Meets all regulation weight and size requirements.
                  </p>
                </motion.div>

              </div>

              {/* Bottom Footer Credits / Details as in the original image */}
              <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-neutral-600/60 z-20 text-[10px] font-mono font-bold tracking-wider">
                <span className="pointer-events-none select-none">Ru</span>
                <button 
                  id="btn-scrolldown-defy"
                  onClick={() => {
                    if (scrollContainerRef.current) {
                      const height = scrollContainerRef.current.clientHeight;
                      scrollContainerRef.current.scrollTo({
                        top: height * 4,
                        behavior: 'smooth'
                      });
                    }
                  }}
                  className="w-12 h-[6px] rounded-full opacity-80 hover:opacity-100 transition-all cursor-pointer flex justify-center items-center"
                  style={{ 
                    backgroundColor: activeColor, 
                    boxShadow: `0 0 10px ${activeColor}B3` 
                  }}
                  title="SCROLL TO DEFY"
                />
                <span className="opacity-0 pointer-events-none select-none">Ru</span> {/* Balanced spacer */}
              </div>

            </div>
          </div>

          {/* ========================================================= */}
          {/* SECTION 5: DEFY GRAVITY (FINAL LAST SECTION)              */}
          {/* ========================================================= */}
          <div className="w-full h-full shrink-0 snap-start relative flex bg-[#010101] overflow-hidden select-none flex-col justify-between p-6 sm:p-12 md:p-16">
            
            {/* Ambient vignette, grid layers, and radial light highlights */}
            <div className="absolute inset-0 pointer-events-none z-0">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
              <div 
                className="absolute inset-x-0 bottom-0 h-64 rounded-full blur-[100px] transition-all duration-1000 ease-out" 
                style={{
                  background: `radial-gradient(circle, ${activeColor}14 0%, transparent 70%)`
                }}
              />
            </div>

            {/* Custom Interactive Three.js Particle pyramids Scene */}
            <PyramidsScene />

            {/* Header / Pill Badge: NEXT LEVEL PERFORMANCE */}
            <div className="w-full flex justify-center z-10 pt-3 sm:pt-4">
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-100px" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="px-4 py-1.5 rounded-full border flex items-center justify-center backdrop-blur-sm transition-all duration-500"
                style={{ borderColor: `${activeColor}66`, backgroundColor: `${activeColor}0D` }}
              >
                <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.25em] font-black uppercase transition-colors duration-500" style={{ color: activeColor }}>
                  NEXT LEVEL PERFORMANCE
                </span>
              </motion.div>
            </div>

            {/* Center Visual Masterpiece Typography Group: DEFY GRAVITY. */}
            <div className="w-full flex-1 flex flex-col items-center justify-center text-center relative z-10 select-none px-4">
              <div className="relative flex flex-col items-center justify-center max-w-[90vw] md:max-w-4xl">
                
                {/* Outlined text layer "DEFY" */}
                <motion.h1 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 0.15, scale: 1 }}
                  viewport={{ once: false }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="font-sans font-black text-[22vw] sm:text-[14vw] md:text-[144px] uppercase tracking-widest text-[#5A5A5A] leading-none mb-[-3vw] sm:mb-[-40px] select-none"
                  style={{
                    WebkitTextStroke: '2px rgba(255, 255, 255, 0.7)',
                    color: 'transparent',
                  }}
                >
                  DEFY
                </motion.h1>

                {/* Solid giant text layer "GRAVITY." */}
                <motion.div 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }}
                  transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center justify-center"
                >
                  <h1 className="font-sans text-[16vw] sm:text-[12vw] md:text-[112px] font-[950] tracking-wider text-white uppercase font-display leading-[0.9] select-none scale-y-110 flex items-end">
                    GRAVITY
                    {/* Orange solid block/square dot at the end */}
                    <span 
                      className="w-[3vw] h-[3vw] md:w-8 md:h-8 ml-3 mb-[1vw] md:mb-1 flex shrink-0 rounded-[2px] transition-all duration-500" 
                      style={{ backgroundColor: activeColor, boxShadow: `0 0 15px ${activeColor}80` }}
                    />
                  </h1>
                </motion.div>
              </div>
            </div>

            {/* Bottom Content Group: Social bar + CTA + Footer */}
            <div className="w-full flex flex-col items-center gap-6 md:gap-8 z-10 pb-2">
              
              {/* Horizontal Middle Bar bounded by thin border lines */}
              <div className="w-full border-t border-b border-white/10 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 px-2 sm:px-4 md:px-8 max-w-6xl mx-auto backdrop-blur-[2px]">
                
                {/* Left indicators */}
                <div className="flex items-center gap-6 text-[9px] sm:text-[10px] text-neutral-400 font-bold font-mono tracking-widest select-none uppercase">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full transition-all duration-500" style={{ backgroundColor: activeColor, boxShadow: `0 0 4px ${activeColor}80` }} />
                    <span>OFFICIAL STORE</span>
                  </div>
                  <div className="text-white/20">|</div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full transition-all duration-500" style={{ backgroundColor: activeColor, boxShadow: `0 0 4px ${activeColor}80` }} />
                    <span>GLOBAL SHIPPING</span>
                  </div>
                </div>

                {/* Center social icons */}
                <div className="flex items-center justify-center gap-6 text-neutral-400">
                  <a 
                    href="https://twitter.com" 
                    target="_blank" 
                    referrerPolicy="no-referrer"
                    className="p-1 cursor-pointer hover:text-white transition-colors duration-300 transform hover:scale-105"
                  >
                    {/* Twitter / X custom clean path */}
                    <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 fill-current">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>

                  {/* Centered Slam Dunk visual logo */}
                  <div className="w-8 h-8 flex items-center justify-center text-neutral-400 hover:text-white transition-colors duration-300 cursor-pointer">
                    <svg viewBox="0 0 40 40" className="w-5.5 h-5.5 text-current">
                      <circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="3.5" fill="none" />
                      <line x1="8" y1="20" x2="32" y2="20" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
                    </svg>
                  </div>

                  <a 
                    href="https://youtube.com" 
                    target="_blank" 
                    referrerPolicy="no-referrer"
                    className="p-1 cursor-pointer hover:text-white transition-colors duration-300 transform hover:scale-105"
                  >
                    {/* YouTube custom path */}
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                      <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.108C19.518 3.5 12 3.5 12 3.5s-7.518 0-9.388.555A3.002 3.002 0 0 0 .502 6.163C0 8.07 0 12 0 12s0 3.93.502 5.837a3.003 3.003 0 0 0 2.11 2.108C4.482 20.5 12 20.5 12 20.5s7.518 0 9.388-.555a3.002 3.002 0 0 0 2.11-2.108C24 15.93 24 12 24 12s0-3.93-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </a>
                </div>

                {/* Right indicators */}
                <div className="text-[9px] sm:text-[10px] text-neutral-400 font-bold font-mono tracking-widest select-none uppercase">
                  SECURE CHECKOUT
                </div>
              </div>

              {/* Shop Collection CTA Button */}
              <motion.button
                id="btn-trigger-shop-collection"
                onClick={handleAddToCart}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="px-14 py-4.5 bg-white text-black font-sans font-black tracking-[0.2em] text-xs sm:text-sm rounded hover:bg-neutral-100 transition-colors duration-300 cursor-pointer shadow-[0_12px_45px_rgba(255,255,255,0.08)] uppercase"
              >
                SHOP COLLECTION
              </motion.button>

              {/* Trademark & Copyright info */}
              <div className="w-full flex items-center justify-between text-neutral-700 pointer-events-none select-none text-[8.5px] font-mono tracking-wider max-w-6xl mx-auto pt-2">
                <span>Ru</span>
                <span className="text-[8px] opacity-75">© 2024 SLAM DUNK STORE. ENGINEERED FOR GREATNESS.</span>
                <span className="opacity-0">Ru</span>
              </div>

            </div>
          </div>
        </div>
      </motion.div>



      {/* 7. Toast Alerts Notification Hub */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-50 px-6 py-3.5 bg-black/90 border border-white/10 rounded-full flex items-center gap-3 backdrop-blur-md shadow-2xl"
          >
            <CheckCircle2 className="w-4 h-4 text-[#FF5A00]" />
            <span className="font-sans text-xs font-bold text-white tracking-widest uppercase">
              {notification}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 8. Luxury Minimal E-commerce Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end"
          >
            {/* Backdrop Dismiss clicker */}
            <div className="absolute inset-0 cursor-pointer" onClick={() => setIsCartOpen(false)} />

            {/* Slider Sheet */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 30, stiffness: 220 }}
              className="relative w-full max-w-md h-full bg-[#050505] border-l border-white/10 p-6 md:p-8 flex flex-col justify-between shadow-2xl z-10 text-white"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-5 h-5 text-[#FF5A00]" />
                  <h3 className="font-display text-2xl tracking-wide font-black">YOUR SELECTIONS</h3>
                </div>
                <button
                  id="btn-close-cart"
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 rounded-full border border-white/10 hover:border-[#FF5A00] hover:text-[#FF5A00] transition-colors duration-300 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto py-6 space-y-5 pr-1">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-white/[0.02] border border-white/10 flex items-center justify-center text-[#6B6B6B]">
                      <ShoppingBag className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-sans text-sm font-semibold text-white">Your bag is empty</p>
                      <p className="font-sans text-xs text-[#6B6B6B] mt-1">Acquire an official campaign release to trigger production.</p>
                    </div>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="px-6 py-2.5 border border-[#FF5A00]/40 text-[#FF5A00] hover:bg-[#FF5A00] hover:text-white transition-all duration-300 rounded font-sans text-xs font-bold tracking-widest cursor-pointer"
                    >
                      BROWSE CAMPAIGN
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <motion.div
                      layout
                      key={item.slide.id}
                      className="flex items-center gap-4 p-4 bg-white/[0.02] border border-white/5 rounded-xl hover:bg-white/[0.04] transition-colors duration-300"
                    >
                      {/* Product Miniature Render circle */}
                      <div className="w-16 h-16 rounded-xl flex items-center justify-center bg-black border border-white/10 relative overflow-hidden p-1.5 shrink-0">
                        <div 
                          className="absolute inset-0 rounded-full blur-lg opacity-40"
                          style={{ background: item.slide.ballGradient.glowFrom }}
                        />
                        <svg viewBox="0 0 200 200" className="w-full h-full relative z-10 z-10">
                          <circle cx="100" cy="100" r="95" fill={item.slide.ballGradient.stop2} />
                          <circle cx="100" cy="100" r="95" fill="none" stroke="#000" strokeWidth="6" opacity="0.6" />
                          <circle cx="100" cy="100" r="95" fill="none" stroke={item.slide.ballGradient.glowFrom} strokeWidth="2" />
                        </svg>
                      </div>

                      {/* Detail Column */}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-sans text-xs font-black truncate tracking-wider text-white uppercase">
                          {item.slide.name}
                        </h4>
                        <p className="font-mono text-[9px] text-[#A0A0A0] mt-0.5 uppercase tracking-wide">
                          {item.slide.specs}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="font-sans text-xs text-[#FF5A00] font-black">
                            {item.slide.price} <span className="text-[10px] text-gray-500 font-normal">x {item.quantity}</span>
                          </span>
                        </div>
                      </div>

                      {/* Remove item button */}
                      <button
                        onClick={() => handleRemoveCartItem(item.slide.id)}
                        className="text-neutral-600 hover:text-red-400 p-1.5 cursor-pointer transition-colors duration-300 shrink-0"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Secure Checkout section */}
              {cart.length > 0 && (
                <div className="pt-5 border-t border-white/10 space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-sans text-[#A0A0A0]">Subtotal</span>
                    <span className="font-sans font-bold text-white">${totalCartPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-sans text-[#A0A0A0]">Shipping</span>
                    <span className="font-sans font-bold text-[#FF5A00] tracking-widest uppercase bg-[#FF5A00]/10 px-2 py-0.5 rounded border border-[#FF5A00]/20">FREE</span>
                  </div>
                  
                  <button
                    id="btn-secure-checkout"
                    onClick={() => alert(`Connecting to secure portal to acquire selections for $${totalCartPrice.toFixed(2)}!`)}
                    className="w-full py-4 bg-[#FF5A00] hover:bg-[#FF6A13] text-white font-sans text-xs font-black tracking-widest rounded-lg transition-colors duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#FF5A00]/20"
                  >
                    PROCEED TO SECURE CHECKOUT
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <p className="text-[9px] text-neutral-600 text-center font-sans">
                    SECURED BY SLAM DUNK ENCRYPTION SYSTEMS
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
