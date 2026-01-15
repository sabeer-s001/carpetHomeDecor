import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import naturePaletteImg from "../../assets/images/collection_nature_palette.jpg";
import premiumWallpapersImg from "../../assets/images/category_premium_wallpapers.jpg";

const categories = [
    {
        id: 1,
        name: "Luxury Carpets",
        image: naturePaletteImg,
        link: "/carpets",
    },
    {
        id: 2,
        name: "Premium Wallpapers",
        image: premiumWallpapersImg,
        link: "/wallpapers",
    },
];

const CategorySection = () => {
    return (
        <section className="relative pt-8 pb-0  bg-white overflow-hidden font-sans">
            <div className="relative z-10 max-w-7xl mx-auto px-6">

                {/* Header Section */}
                <div className="text-center mb-10 md:mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-[10px] font-bold tracking-[0.4em] uppercase text-primary/60"
                    >
                        Collections
                    </motion.span>

                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-3xl md:text-5xl font-serif text-gray-900 mt-2"
                    >
                        Shop By Category
                    </motion.h2>

                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="w-16 h-[1.5px] bg-primary/20 mx-auto mt-6"
                    />
                </div>

                {/* Categories Grid - Side by Side on Mobile */}
                <div className="grid grid-cols-2 gap-4 md:gap-12 max-w-5xl mx-auto">
                    {categories.map((category, index) => (
                        <motion.div
                            key={category.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                        >
                            <Link to={category.link} className="group relative block w-full h-[220px] md:h-[400px] overflow-hidden rounded-2xl bg-black/5">
                                {/* Image with Scale Effect */}
                                <motion.img
                                    src={category.image || null}
                                    alt={category.name}
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                />

                                {/* Overlay Layers */}
                                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-colors duration-500" />

                                {/* Content Overlay */}
                                <div className="absolute inset-0 flex flex-col items-center justify-end p-6 md:p-10 bg-gradient-to-t from-black/40 via-transparent to-transparent text-center">
                                    <h3 className="text-lg md:text-3xl font-serif text-white mb-2 md:mb-3 drop-shadow-md">
                                        {category.name}
                                    </h3>

                                    {/* Explore Now Button with Underline Animation */}
                                    <div className="relative group/btn overflow-hidden">
                                        <span className="text-[9px] md:text-[11px] font-bold uppercase tracking-[0.3em] text-white/90 group-hover:text-white transition-colors duration-300">
                                            Explore Now
                                        </span>
                                        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white transform -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-500" />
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

export default CategorySection;
