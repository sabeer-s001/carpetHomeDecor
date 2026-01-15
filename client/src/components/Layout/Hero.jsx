import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import bg3 from '../../assets/bg3.jpg'
import gptimg from '../../assets/gptim.png'
import donlo from '../../assets/image.png'
import phoHeroImg from '../../assets/pho-hero_img.png'
import unnamed from '../../assets/unnamed.jpg'
import imh from '../../assets/imh.png'


// Update slider images with desktop and mobile versions
// Using high-quality curated Japandi-style images
const sliderImages = [
  {
    desktopUrl: bg3,
    mobileUrl: unnamed,
    title: "Premium Carpets",
    subtitle: "Exquisite Texture"
  },
  {
    desktopUrl: gptimg,
    mobileUrl: phoHeroImg,
    title: "Artistic Wallpapers",
    subtitle: "Sophisticated Walls"
  },
  {
    desktopUrl: imh,
    mobileUrl: donlo,
    title: "Eco-Friendly Rugs",
    subtitle: "Natural Living"
  }
];

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Check for screen size and handle resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Initial check
    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Auto-slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % sliderImages.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[65vh] min-h-[500px] md:h-[calc(100vh-8rem)] md:min-h-[600px] overflow-hidden bg-[#F7F6F2]">

      {/* Background Slider */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentIndex}-${isMobile}`}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src={(isMobile ? sliderImages[currentIndex].mobileUrl : sliderImages[currentIndex].desktopUrl) || null}
              alt={sliderImages[currentIndex].title}
              className="w-full h-full object-cover object-center"
              loading="eager"
            />
            {/* Soft Premium Overlays */}
            <div className="absolute inset-0 bg-black/10 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 md:from-black/20 md:to-black/40" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Content Container */}
      <div className="relative z-10 h-full flex flex-col justify-between md:justify-center px-6 py-12 md:py-0 text-center md:text-left">
        <div className="max-w-7xl mx-auto w-full h-full md:h-auto flex flex-col md:block justify-between">
          <div className="max-w-2xl text-center md:text-left h-full flex flex-col justify-between md:block md:h-auto md:justify-start space-y-6 md:space-y-8 mx-auto md:mx-0 mt-4 md:mt-0">

            {/* Badge & Title */}
            <div className="space-y-6 md:space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <span className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 text-white text-[11px] md:text-xs tracking-[0.3em] uppercase font-bold rounded-full shadow-sm">
                  Limited Edition • 2026
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif text-white leading-[1.05] md:leading-[1.1] drop-shadow-2xl"
              >
                {sliderImages[currentIndex].title.split(' ')[0]} <br className="hidden md:block" />
                <span className="italic font-light opacity-90">{sliderImages[currentIndex].title.split(' ').slice(1).join(' ')}</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="hidden md:block text-base md:text-lg text-white/90 font-light max-w-xs sm:max-w-md mx-auto md:mx-0 leading-relaxed drop-shadow-md"
              >
                Elevate your space with our {sliderImages[currentIndex].subtitle.toLowerCase()} collection. Designed for the modern sanctuary.
              </motion.p>
            </div>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-col sm:flex-row gap-4 pt-4 items-center md:items-start justify-center md:justify-start mb-6 md:mb-0"
            >
              <Link
                to="/shop"
                className="group relative w-[240px] md:w-auto px-0 md:px-10 py-3 md:py-4 bg-white text-black text-[10px] md:text-xs uppercase tracking-[0.2em] font-bold transition-all duration-500 hover:bg-black hover:text-white text-center shadow-xl active:scale-[0.98] overflow-hidden"
              >
                <span className="relative z-10">Shop Collection</span>
              </Link>

              <Link
                to="/about"
                className="w-[240px] md:w-auto px-0 md:px-10 py-3 md:py-4 border border-white/30 backdrop-blur-sm text-white text-[10px] md:text-xs uppercase tracking-[0.2em] font-bold transition-all duration-500 hover:bg-white/10 text-center active:scale-[0.98]"
              >
                Our Story
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 md:bottom-10 md:left-auto md:right-12 md:translate-x-0 z-20 flex gap-3">
        {sliderImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`group relative h-1 transition-all duration-500 ${currentIndex === index ? "w-10 md:w-16 bg-white" : "w-6 md:w-8 bg-white/30 hover:bg-white/50"}`}
            aria-label={`Go to slide ${index + 1}`}
          >
            <span className="absolute -top-4 left-0 text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity font-bold tracking-widest">
              0{index + 1}
            </span>
          </button>
        ))}
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-12 hidden lg:flex flex-col items-center gap-4 text-white/50"
      >
        <span className="text-[9px] uppercase tracking-[0.4em] rotate-90 origin-left translate-x-1.5 whitespace-nowrap">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;




