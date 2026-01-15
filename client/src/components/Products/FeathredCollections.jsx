import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import artisanLoomImg from "../../assets/artisan-loom.png";
import showroomImg from "../../assets/showroom.png";
import naturePaletteImg from "../../assets/images/collection_nature_palette.jpg";
import noiseTexture from "../../assets/images/noise.svg";

const collections = [
    {
        id: 2,
        title: "Nature's Palette",
        label: "Collection 02",
        description: "Earthy tones and raw textures inspired by the rugged beauty of the Scandinavian coast.",
        image: naturePaletteImg,
        link: "/carpets",
        aspect: "aspect-[4/5] md:aspect-[3/4]",
        offset: "md:-translate-y-8"
    },
    {
        id: 1,
        title: "Artisan Loom",
        label: "Collection 01",
        description: "Hand-knotted masterpieces featuring organic wool and timeless minimalist patterns.",
        image: artisanLoomImg,
        link: "/rugs",
        aspect: "aspect-[4/5] md:aspect-[5/6]",
        offset: "md:translate-y-12"
    },

];

const FeathredCollections = () => {
    return (
        <section className="py-32 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-start mb-24 gap-8">
                    <div className="space-y-4 max-w-xl">
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-[10px] font-bold tracking-[0.4em] uppercase text-primary/60 block"
                        >
                            Curated Series
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-6xl font-serif text-gray-950 leading-tight"
                        >
                            Refining the Art <br className="hidden md:block" /> of Modern Living
                        </motion.h2>
                    </div>
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        <Link to="/shop" className="group flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 hover:text-primary transition-all duration-500">
                            Explore Archive <div className="w-12 h-[1px] bg-gray-200 group-hover:w-16 group-hover:bg-primary transition-all duration-500" />
                        </Link>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-start relative">
                    {/* Background Decorative Text */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-serif text-primary/[0.02] select-none pointer-events-none whitespace-nowrap z-0">
                        ESSENTIALS
                    </div>

                    {collections.map((collection, index) => (
                        <motion.div
                            key={collection.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 1, delay: index * 0.2 }}
                            className={`${collection.offset} relative z-10`}
                        >
                            <Link
                                to={collection.link}
                                className="group block relative"
                            >
                                <div className={`relative overflow-hidden rounded-2xl shadow-2xl transition-all duration-700 ${collection.aspect}`}>
                                    <motion.img
                                        src={collection.image || null}
                                        alt={collection.title}
                                        className="w-full h-full object-cover transition-transform duration-2000 ease-out group-hover:scale-110"
                                    />

                                    {/* Grain Overlay */}
                                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url(${noiseTexture})` }} />

                                    {/* Number Badge */}
                                    <div className="absolute top-8 left-8">
                                        <span className="text-4xl md:text-6xl font-serif text-white/20 group-hover:text-white/40 transition-colors duration-500">
                                            0{collection.id}
                                        </span>
                                    </div>

                                    {/* Content Card */}
                                    <div className="absolute bottom-8 left-8 right-8">
                                        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                                            <div className="flex items-center gap-3 mb-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-white transition-transform group-hover:scale-150" />
                                                <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-white/70">{collection.label}</span>
                                            </div>
                                            <h3 className="text-2xl md:text-3xl font-serif text-white mb-3 leading-tight">{collection.title}</h3>
                                            <p className="text-xs md:text-sm text-white/60 font-light leading-relaxed mb-6 max-w-xs transition-opacity duration-500 opacity-60 group-hover:opacity-100">
                                                {collection.description}
                                            </p>
                                            <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] font-bold text-white group-hover:text-white transition-colors">
                                                Visit Gallery <ArrowRight className="w-4 h-4 transform group-hover:translate-x-2 transition-transform duration-500" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeathredCollections;