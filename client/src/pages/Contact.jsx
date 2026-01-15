import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';


const Contact = () => {
    return (
        <div className="bg-background min-h-screen pt-24 pb-32">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="max-w-2xl mb-12 md:mb-20">
                    <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-primary mb-4 block">Get in Touch</span>
                    <h1 className="text-3xl sm:text-4xl md:text-6xl font-serif text-gray-900 leading-tight text-balance">
                        Let's Craft Your Perfect Space.
                    </h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white p-6 sm:p-10 md:p-12 rounded-sm border border-gray-100 shadow-sm"
                    >
                        <form className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Full Name</label>
                                    <input type="text" className="w-full py-4 border-b border-gray-100 focus:border-primary focus:outline-none bg-transparent transition-colors font-light" placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Email Address</label>
                                    <input type="email" className="w-full py-4 border-b border-gray-100 focus:border-primary focus:outline-none bg-transparent transition-colors font-light" placeholder="john@example.com" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Subject</label>
                                <select className="w-full py-4 border-b border-gray-100 focus:border-primary focus:outline-none bg-transparent transition-colors font-light appearance-none mt-2">
                                    <option>Inquiry about Carpets</option>
                                    <option>Wallpaper Customization</option>
                                    <option>Shipping & Delivery</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Message</label>
                                <textarea rows="4" className="w-full py-4 border-b border-gray-100 focus:border-primary focus:outline-none bg-transparent transition-colors font-light resize-none" placeholder="How can we help you?"></textarea>
                            </div>
                            <button className="flex items-center gap-3 bg-[#1A1A1A] text-white px-10 py-5 rounded-sm text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-primary transition-all duration-300">
                                Send Message <Send size={14} />
                            </button>
                        </form>
                    </motion.div>

                    {/* Information */}
                    <div className="space-y-16">

                        <div className="space-y-12">
                            <div className="space-y-6">
                                <div className="flex items-center gap-3 text-primary">
                                    <MapPin size={18} />
                                    <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold">Our Pune Locations</h3>
                                </div>
                                <div className="space-y-8">
                                    <div className="space-y-2">
                                        <p className="text-xs font-bold text-gray-900 uppercase tracking-widest">MG Road (Cantonment)</p>
                                        <p className="text-sm text-gray-500 font-light leading-relaxed">
                                            Shop no 131, 132, MG Road, Pune Cantonment, Pune 411001<br />
                                            <span className="text-primary">+91 9140642180</span>
                                        </p>
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-xs font-bold text-gray-900 uppercase tracking-widest">Hadapsar (Laxmi Vihar)</p>
                                        <p className="text-sm text-gray-500 font-light leading-relaxed">
                                            Shop no 4, Laxmi Vihar, Hadapsar, Pune 411028<br />
                                            <span className="text-primary">+91 7276466393</span>
                                        </p>
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-xs font-bold text-gray-900 uppercase tracking-widest">Hadapsar (Gym World)</p>
                                        <p className="text-sm text-gray-500 font-light leading-relaxed">
                                            Shop no 1,2 15 no, Solapur Rd, Hadapsar 412307<br />
                                            <span className="text-primary">+91 7276466393</span>
                                        </p>
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-xs font-bold text-gray-900 uppercase tracking-widest">Chandan Nagar (Kharadi)</p>
                                        <p className="text-sm text-gray-500 font-light leading-relaxed">
                                            Mundhwa-Kharadi Rd, Chandan Nagar 411014<br />
                                            <span className="text-primary">+91 9699823022</span>
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-4 border-t border-gray-100">
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 text-primary">
                                        <Mail size={18} />
                                        <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold">Write to Us</h3>
                                    </div>
                                    <p className="text-sm text-gray-500 font-light leading-relaxed">
                                        hello@carpetdecor.com<br />
                                        support@carpetdecor.com
                                    </p>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 text-primary">
                                        <Phone size={18} />
                                        <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold">General Support</h3>
                                    </div>
                                    <p className="text-sm text-gray-500 font-light leading-relaxed">
                                        +91 9140642180<br />
                                        Mon - Sun, 9am - 10pm
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className="aspect-video w-full bg-[#f8f7f4] rounded-sm relative overflow-hidden flex items-center justify-center border border-gray-100">
                            <div className="absolute inset-0 opacity-20 grayscale">
                                {/* <img src={mapPlaceholderImg} className="w-full h-full object-cover" /> */}
                            </div>
                            <div className="relative text-center space-y-3">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg mx-auto mb-4 scale-125">
                                    <MapPin className="text-primary" />
                                </div>
                                <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400 block pt-4">Atelier Location</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
