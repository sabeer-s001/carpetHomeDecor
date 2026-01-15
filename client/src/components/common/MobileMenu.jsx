import { useEffect } from "react";
import { Link } from "react-router-dom";
import { X, User, ShoppingBag, Package, ChevronRight } from "lucide-react";
import logo from "../../assets/logo_new.svg";

/**
 * MobileMenu Component
 * Refined sidebar-style menu with logo and premium UI.
 */
const MobileMenu = ({ open, setOpen, toggleCartDrawer }) => {
    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "auto";
    }, [open]);

    return (
        <>
            {/* Sidebar Drawer */}
            <div
                className={`fixed top-0 left-0 h-screen w-[85%] max-w-[340px] bg-white z-[1001] shadow-[10px_0_40px_rgba(0,0,0,0.1)] transition-transform duration-500 ease-menu ${open ? "translate-x-0" : "-translate-x-full"
                    } flex flex-col`}
            >
                {/* Header with Logo */}
                <div className="flex items-center justify-between p-6 border-b border-gray-50">
                    <Link to="/" onClick={() => setOpen(false)} className="transition-transform active:scale-95 duration-300">
                        <img src={logo} alt="Carpet Home Decor" className="h-9 w-auto" />
                    </Link>
                    <button
                        onClick={() => setOpen(false)}
                        className="p-2 hover:bg-gray-50 rounded-full transition-colors active:scale-90"
                        aria-label="Close menu"
                    >
                        <X size={22} strokeWidth={1.5} className="text-gray-900" />
                    </button>
                </div>

                {/* Navigation Content */}
                <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col gap-1">
                    <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mb-4 px-2">Collections</h3>
                    <Link
                        to="/carpets"
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between px-3 py-4 text-gray-700 hover:text-primary hover:bg-primary/5 rounded-xl transition-all group"
                    >
                        <span className="text-lg font-serif">Carpets</span>
                        <ChevronRight size={18} className="text-gray-300 group-hover:text-primary transition-colors" />
                    </Link>
                    <Link
                        to="/wallpapers"
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between px-3 py-4 text-gray-700 hover:text-primary hover:bg-primary/5 rounded-xl transition-all group"
                    >
                        <span className="text-lg font-serif">Wallpapers</span>
                        <ChevronRight size={18} className="text-gray-300 group-hover:text-primary transition-colors" />
                    </Link>
                    <Link
                        to="/rugs"
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between px-3 py-4 text-gray-700 hover:text-primary hover:bg-primary/5 rounded-xl transition-all group"
                    >
                        <span className="text-lg font-serif">Rugs</span>
                        <ChevronRight size={18} className="text-gray-300 group-hover:text-primary transition-colors" />
                    </Link>

                    <div className="my-6 border-t border-gray-100 mx-2" />

                    <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mb-4 px-2">Account & Utilities</h3>
                    <Link
                        to="/profile"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-4 px-3 py-4 text-gray-700 hover:text-primary hover:bg-primary/5 rounded-xl transition-all"
                    >
                        <User size={20} strokeWidth={1.5} className="text-gray-400" />
                        <span className="font-medium">My Profile</span>
                    </Link>
                    <Link
                        to="/orders"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-4 px-3 py-4 text-gray-700 hover:text-primary hover:bg-primary/5 rounded-xl transition-all"
                    >
                        <Package size={20} strokeWidth={1.5} className="text-gray-400" />
                        <span className="font-medium">My Orders</span>
                    </Link>
                    <button
                        onClick={() => {
                            setOpen(false);
                            toggleCartDrawer();
                        }}
                        className="w-full flex items-center gap-4 px-3 py-4 text-gray-700 hover:text-primary hover:bg-primary/5 rounded-xl transition-all"
                    >
                        <ShoppingBag size={20} strokeWidth={1.5} className="text-gray-400" />
                        <span className="font-medium">My Shopping Bag</span>
                    </button>

                    <div className="my-6 border-t border-gray-100 mx-2" />

                    <div className="flex flex-col gap-2 mt-2 px-3">
                        <Link to="/about" onClick={() => setOpen(false)} className="text-sm text-gray-500 hover:text-primary transition-colors py-1">About Us</Link>
                        <Link to="/contact" onClick={() => setOpen(false)} className="text-sm text-gray-500 hover:text-primary transition-colors py-1">Contact Support</Link>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-8 bg-gray-50/50 mt-auto border-t border-gray-100">
                    <p className="text-[10px] uppercase tracking-[0.2em] font-semibold text-gray-400">
                        © 2026 Home Carpet Decor
                    </p>
                </div>
            </div>

            {/* Backdrop */}
            <div
                className={`fixed inset-0 bg-black/40 backdrop-blur-[2px] z-[1000] transition-opacity duration-500 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                    }`}
                onClick={() => setOpen(false)}
            />

        </>
    );
};

export default MobileMenu;
