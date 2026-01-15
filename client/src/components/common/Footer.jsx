import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Twitter,
  MapPin,
  Phone,
  Mail,
  ArrowRight
} from "lucide-react";
import logo from "../../assets/logo_new.svg";

const Footer = () => {
  return (
    <footer className="bg-[#F9F8F6] text-[#2D2D2D] pt-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16 lg:gap-20">

          {/* Brand Column */}
          <div className="space-y-8">
            <Link to="/" className="block group">
              <img src={logo} alt="Carpet Home Decor" className="h-10 w-auto object-contain transition-transform group-hover:scale-105 duration-500" />
            </Link>
            <p className="text-sm leading-relaxed text-gray-500 font-light max-w-xs">
              Crafting sanctuary through texture and design. Discover our curated collection of hand-tufted carpets and premium home decor.
            </p>
            <div className="flex gap-5 pt-2">
              {[Instagram, Facebook, Twitter].map((Icon, idx) => (
                <a key={idx} href="#" className="p-2.5 bg-white border border-gray-100 rounded-full hover:bg-primary hover:text-white hover:border-primary transition-all duration-500 shadow-sm hover:shadow-lg hover:shadow-primary/20 group">
                  <Icon size={18} strokeWidth={1.2} className="group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-xl mb-8 tracking-tight">Explore</h3>
            <ul className="space-y-5 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">
              {[
                { name: "Carpets", path: "/carpets" },
                { name: "Rugs", path: "/rugs" },
                { name: "Wallpapers", path: "/wallpapers" },
                { name: "Our Story", path: "/about" },
                { name: "Contact", path: "/contact" }
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="hover:text-primary transition-all duration-300 inline-block hover:translate-x-2">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-serif text-xl mb-8 tracking-tight">Support</h3>
            <ul className="space-y-5 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">
              {["FAQ", "Shipping & Returns", "Care Guide", "Privacy Policy", "Terms of Service"].map((item) => (
                <li key={item}>
                  <Link to={`/${item.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-")}`} className="hover:text-primary transition-all duration-300 inline-block hover:translate-x-2">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="bg-white/50 backdrop-blur-sm p-8 rounded-xl border border-gray-100">
            <h3 className="font-serif text-xl mb-6 tracking-tight">Join Our Family</h3>
            <p className="text-sm text-gray-500 mb-6 font-light leading-relaxed">
              Subscribe for mindful design updates and exclusive access.
            </p>
            <form className="space-y-4">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-5 py-3.5 bg-white border border-gray-100 rounded-lg focus:outline-none focus:border-primary text-sm transition-all duration-300 placeholder:text-gray-300"
              />
              <button className="w-full px-6 py-4 bg-[#2D2D2D] text-white text-[10px] uppercase tracking-[0.3em] font-bold rounded-lg hover:bg-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-500 flex items-center justify-center gap-3 group">
                Subscribe
                <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform duration-500" />
              </button>
            </form>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-100 bg-[#F9F8F6]">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">
          <p>© {new Date().getFullYear()} Carpet Home Decor. All rights reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <span className="text-primary/60">Designed with Mindfulness</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
