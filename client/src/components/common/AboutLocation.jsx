import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Users } from "lucide-react";
import textureFelt from "../../assets/images/texture_felt.png";

const AboutLocation = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 40, scale: 0.98 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 1.2,
                ease: [0.22, 1, 0.36, 1]
            }
        }
    };

    return (
        <section className="relative py-12 md:py-32 bg-white overflow-hidden font-sans">
            {/* Subtle background grain or texture could go here */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url(${textureFelt})` }} />

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="relative z-10 max-w-7xl mx-auto px-4 md:px-6"
            >
                {/* Feature Cards Grid */}
                <div className="grid grid-cols-2 gap-4 md:gap-16 max-w-5xl mx-auto">

                    {/* Location Card */}
                    <motion.div variants={cardVariants}>
                        <Link
                            to="/about#locations"
                            className="group relative block bg-white hover:bg-white p-4 md:p-20 rounded-[2.2rem] md:rounded-[3.5rem] shadow-[0_10px_40px_-10px_theme(colors.primary.DEFAULT/20%)] hover:shadow-[0_45px_100px_-15px_theme(colors.primary.DEFAULT/40%)] transition-all duration-700 text-center border-2 border-primary/20 hover:border-primary/60 h-[220px] md:h-[500px] flex flex-col items-center justify-center overflow-hidden hover:scale-[1.02] active:scale-[0.98]"
                        >
                            {/* Decorative Blur Circle - Theme primary color */}
                            <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/25 transition-colors duration-700" />

                            {/* Subtle Border Glow */}
                            <div className="absolute inset-0 rounded-[2.2rem] md:rounded-[3.5rem] bg-gradient-to-br from-[#945C3E]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                            <div className="relative z-10 w-12 h-12 md:w-28 md:h-28 bg-primary/5 rounded-[1.2rem] md:rounded-[2.5rem] flex items-center justify-center mb-3 md:mb-10 group-hover:bg-primary group-hover:text-white transition-all duration-500 ease-out group-hover:rotate-[8deg] group-hover:scale-110 shadow-lg group-hover:shadow-primary/40 text-primary border border-primary/30">
                                <MapPin className="w-6 h-6 md:w-14 md:h-14" strokeWidth={0.75} />
                            </div>

                            <h2 className="relative z-10 text-[14px] md:text-5xl font-serif text-gray-900 mb-2 md:mb-8 group-hover:text-gray-950 transition-colors duration-300 tracking-tight leading-[1.2]">
                                Find our location <br /> in Pune
                            </h2>

                            <p className="hidden md:block text-gray-500 font-light text-lg leading-relaxed max-w-xs mb-10 opacity-70 group-hover:opacity-90 transition-opacity duration-300">
                                Experience the tactile beauty of Japandi soul at our Koregaon Park studio.
                            </p>

                            <div className="relative z-10 flex items-center space-x-2 md:space-x-4 text-[9px] md:text-[13px] font-bold uppercase tracking-[0.2em] md:tracking-[0.4em] text-primary/90 group-hover:text-primary transition-all duration-300">
                                <span className="group-hover:translate-x-1 transition-transform duration-300">Get Directions</span>
                                <div className="w-8 md:w-12 h-[1px] bg-primary/20 group-hover:bg-primary transition-all duration-300 origin-left group-hover:scale-x-125" />
                            </div>
                        </Link>
                    </motion.div>

                    {/* About Us Card */}
                    <motion.div variants={cardVariants}>
                        <Link
                            to="/about"
                            className="group relative block bg-white hover:bg-white p-4 md:p-20 rounded-[2.2rem] md:rounded-[3.5rem] shadow-[0_10px_40px_-10px_theme(colors.accent.DEFAULT/20%)] hover:shadow-[0_45px_100px_-15px_theme(colors.accent.DEFAULT/40%)] transition-all duration-700 text-center border-2 border-accent/30 hover:border-accent/80 h-[220px] md:h-[500px] flex flex-col items-center justify-center overflow-hidden hover:scale-[1.02] active:scale-[0.98]"
                        >
                            {/* Decorative Blur Circle - Theme accent color */}
                            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-accent/20 rounded-full blur-3xl group-hover:bg-accent/40 transition-colors duration-700" />

                            {/* Subtle Border Glow */}
                            <div className="absolute inset-0 rounded-[2.2rem] md:rounded-[3.5rem] bg-gradient-to-tl from-[#6B7563]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                            <div className="relative z-10 w-12 h-12 md:w-28 md:h-28 bg-accent/10 rounded-[1.2rem] md:rounded-[2.5rem] flex items-center justify-center mb-3 md:mb-10 group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-500 ease-out group-hover:-rotate-[8deg] group-hover:scale-110 shadow-lg group-hover:shadow-accent/40 text-accent-foreground border border-accent/40">
                                <Users className="w-6 h-6 md:w-14 md:h-14" strokeWidth={0.75} />
                            </div>

                            <h2 className="relative z-10 text-[14px] md:text-5xl font-serif text-gray-900 mb-2 md:mb-8 group-hover:text-gray-950 transition-colors duration-300 tracking-tight leading-[1.2]">
                                Our Story & <br /> Craftsmanship
                            </h2>

                            <p className="hidden md:block text-gray-500 font-light text-lg leading-relaxed max-w-xs mb-10 opacity-70 group-hover:opacity-90 transition-opacity duration-300">
                                Discover three generations of expertise and the heart behind every weave.
                            </p>

                            <div className="relative z-10 flex items-center space-x-2 md:space-x-4 text-[9px] md:text-[13px] font-bold uppercase tracking-[0.2em] md:tracking-[0.4em] text-accent-foreground/90 group-hover:text-accent-foreground transition-all duration-300">
                                <span className="group-hover:translate-x-1 transition-transform duration-300">Learn More</span>
                                <div className="w-8 md:w-12 h-[1px] bg-accent/30 group-hover:bg-accent transition-all duration-300 origin-left group-hover:scale-x-125" />
                            </div>
                        </Link>
                    </motion.div>

                </div>
            </motion.div>
        </section>
    );
};

export default AboutLocation;
