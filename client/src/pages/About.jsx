import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ArrowRight, Phone, Clock } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import aboutBg from '../assets/about-bg.png';
import aboutDetailImg from '../assets/images/about_detail.jpg';

const stores = [
    {
        name: "Store 01 - MG Road",
        address: "Shop no 131, 132, MG Road, next to Themes Furnishing, Pune Cantonment, Pune, Maharashtra 411001",
        phone: "9140642180 / 8652000218",
        hours: "9 AM - 10 PM",
        maps: "https://maps.google.com/?q=Shop+no+131+132+MG+Road+Pune"
    },
    {
        name: "Store 02 - Hadapsar",
        address: "Shop no 4, Pune - Solapur Rd, opp. Vaibhav Complex, near Kala Sagar Furniture, Laxmi Vihar, Hadapsar, Pune, Maharashtra 411028",
        phone: "7276466393 / 8999199843",
        hours: "9 AM - 10 PM",
        maps: "https://maps.google.com/?q=Shop+no+4+Pune+Solapur+Rd+Hadapsar"
    },
    {
        name: "Store 03 - Hadapsar (Gym World)",
        address: "Shop no 1,2 15 no, Solapur Rd, near Gym World, Hadapsar, Pune, Maharashtra 412307",
        phone: "7276466393 / 8652000218",
        hours: "9 AM - 10 PM",
        maps: "https://maps.google.com/?q=Shop+no+1+2+15+no+Solapur+Rd+Hadapsar"
    },
    {
        name: "Store 04 - Chandan Nagar",
        address: "Mundhwa - Kharadi Rd, opp. HP Petrol Pump, Chandan Nagar, Kharadi, Pune, Maharashtra 411014",
        phone: "9699823022 / 9140642180",
        hours: "9 AM - 10 PM",
        maps: "https://maps.google.com/?q=Mundhwa+Kharadi+Rd+Chandan+Nagar+Pune"
    }
];

const About = () => {
    const { hash } = useLocation();

    React.useEffect(() => {
        if (hash === '#locations') {
            const timer = setTimeout(() => {
                const element = document.getElementById('locations');
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
            return () => clearTimeout(timer);
        }
    }, [hash]);

    return (
        <div className="bg-background min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[#F2F0EA]">
                    <motion.div
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 2, ease: "easeOut" }}
                        className="w-full h-full"
                    >
                        <img
                            src={aboutBg}
                            alt="Minimalist Japandi Interior"
                            className="w-full h-full object-cover opacity-80 contrast-[1.05]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#F2F0EA]/10 to-[#F2F0EA]/40" />
                    </motion.div>
                </div>
                <div className="relative text-center space-y-6 px-6 max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.21, 0.45, 0.32, 0.9] }}
                    >
                        <span className="text-[10px] md:text-[12px] font-bold tracking-[0.6em] uppercase text-primary mb-4 block">
                            Our Story
                        </span>
                        <h1 className="text-5xl sm:text-6xl md:text-8xl font-serif text-gray-900 leading-[1.05] text-balance tracking-tight">
                            Carpet Home Decor
                        </h1>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 1.2 }}
                        className="w-px h-24 bg-primary/30 mx-auto mt-12"
                    />
                </div>
            </section>

            {/* Philosophy Section */}
            <section className="max-w-4xl mx-auto px-6 py-24 md:py-32">
                <div className="space-y-12">
                    <div className="space-y-6">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-serif text-gray-900 leading-tight"
                        >
                            20+ Years of Expertise in Home Décor
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-lg md:text-xl text-gray-600 font-light leading-relaxed"
                        >
                            With over two decades in the home décor industry, we bring you top-quality services and elegant products to transform your living spaces. Our expert team ensures you get the best guidance and solutions.
                        </motion.p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="space-y-4 p-8 bg-[#FDFCF9] rounded-2xl"
                        >
                            <span className="text-[10px] font-bold uppercase tracking-widest text-primary">01. Craftsmanship</span>
                            <p className="text-sm text-gray-500 font-light leading-loose">
                                Every rug and wallpaper in our collection is curated for its soul. We work with artisans who treat
                                natural materials with the respect they deserve, ensuring longevity and timeless beauty.
                            </p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="space-y-4 p-8 bg-[#FDFCF9] rounded-2xl"
                        >
                            <span className="text-[10px] font-bold uppercase tracking-widest text-primary">02. Sustainability</span>
                            <p className="text-sm text-gray-500 font-light leading-loose">
                                We believe in conscious living. Our products use organic fibers, non-toxic dyes, and sustainable
                                production methods that respect both the earth and the hands that make them.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Image Grid Section */}
            <section className="px-6 py-12">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="aspect-square bg-[#F2F0EA] rounded-2xl overflow-hidden md:mt-12"
                    >
                        <img src={aboutDetailImg} className="w-full h-full object-cover" alt="Detail" />
                    </motion.div>
                </div>
            </section>

            {/* Our Stores Section */}
            <section id="locations" className="bg-white py-24 md:py-32 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16 space-y-4">
                        <span className="text-[10px] md:text-[12px] font-bold uppercase tracking-[0.6em] text-primary block">Visit Us</span>
                        <h2 className="text-4xl md:text-6xl font-serif text-gray-900 leading-tight">Our Locations in Pune</h2>
                        <p className="text-gray-500 font-light text-lg max-w-2xl mx-auto">
                            Experience our collection in person across our four conveniently located stores. Each space is designed to help you find the perfect decor for your sanctuary.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                        {stores.map((store, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: index * 0.1 }}
                                className="group bg-[#FDFCF9] p-8 md:p-10 rounded-2xl border border-gray-100 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500"
                            >
                                <div className="space-y-6">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-xl font-serif text-gray-900">{store.name}</h3>
                                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-primary border border-gray-100 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                                            <MapPin size={18} strokeWidth={1.5} />
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex gap-4">
                                            <div className="text-primary pt-1 text-sm">
                                                <MapPin size={16} strokeWidth={1.5} />
                                            </div>
                                            <p className="text-gray-500 font-light text-sm leading-relaxed italic">
                                                {store.address}
                                            </p>
                                        </div>

                                        <div className="flex gap-4">
                                            <div className="text-primary pt-1 text-sm">
                                                <Phone size={16} strokeWidth={1.5} />
                                            </div>
                                            <p className="text-gray-500 font-light text-sm tracking-wide">
                                                {store.phone}
                                            </p>
                                        </div>

                                        <div className="flex gap-4">
                                            <div className="text-primary pt-1 text-sm">
                                                <Clock size={16} strokeWidth={1.5} />
                                            </div>
                                            <p className="text-gray-500 font-light text-sm">
                                                Open Daily: <span className="font-medium text-gray-700">{store.hours}</span>
                                            </p>
                                        </div>
                                    </div>

                                    <motion.a
                                        href={store.maps}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-primary border-b border-primary/20 pb-1 hover:border-primary transition-all pt-4"
                                    >
                                        Get Directions <ArrowRight size={12} />
                                    </motion.a>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quote Section */}
            <section className="bg-[#1A1A1A] py-32 text-center text-white px-6">
                <div className="max-w-2xl mx-auto space-y-8">
                    <p className="text-2xl md:text-3xl font-serif italic leading-relaxed opacity-90">
                        "Design is not just what it looks like and feels like. Design is how it works... and how it makes you feel."
                    </p>
                    <div className="h-px w-12 bg-white/20 mx-auto" />
                    <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Founder, Carpet Home Decor</span>
                </div>
            </section>
        </div>
    );
};

export default About;
