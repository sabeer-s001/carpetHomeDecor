import { Link } from "react-router-dom";
import { Menu, X, ShoppingBag, User } from "lucide-react";
import { useState } from "react";
import { useSelector } from "react-redux";
import logo from "../../assets/logo_new.svg";
import SearchBar from "./SearchBar.jsx";
import CartDrawer from "../Layout/CartDrawer";
import MobileMenu from "./MobileMenu";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [searchActive, setSearchActive] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { totalQuantity } = useSelector((state) => state.cart);

  const toggleCartDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };


  return (
    <>
      <nav className="w-full bg-white/70 backdrop-blur-xl border-b border-gray-100 transition-all duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-20 flex items-center justify-between">

          {/* 🔍 SEARCH MODE (Full Width) */}
          {searchActive ? (
            <div className="w-full animate-in fade-in slide-in-from-top-2 duration-500">
              <SearchBar
                active={searchActive}
                onClose={() => setSearchActive(false)}
              />
            </div>
          ) : (
            <>
              {/* Logo & Mobile Menu */}
              <div className="flex items-center gap-2 md:gap-4">
                <button
                  className="md:hidden p-3 -ml-2 hover:bg-secondary/20 rounded-full transition-all duration-300 active:scale-90 touch-manipulation"
                  onClick={() => setOpen(!open)}
                >
                  {open ? <X strokeWidth={1.2} className="w-6 h-6" /> : <Menu strokeWidth={1.2} className="w-6 h-6" />}
                </button>

                <Link to="/" className="flex-shrink-0">
                  <img
                    src={logo}
                    alt="Carpet Home Decor"
                    className="h-8 sm:h-9 md:h-10 w-auto object-contain transition-transform hover:scale-105 duration-500"
                  />
                </Link>
              </div>

              {/* Desktop Menu */}
              <ul className="hidden md:flex items-center gap-12">
                {["Carpets", "Wallpapers", "Rugs", "About", "Contact"].map(
                  (item) => (
                    <li key={item}>
                      <Link
                        to={`/${item.toLowerCase()}`}
                        className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#2D2D2D]/70 hover:text-primary transition-all duration-500 relative group"
                      >
                        {item}
                        <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-primary transition-all duration-500 group-hover:w-full group-hover:left-0"></span>
                      </Link>
                    </li>
                  )
                )}
              </ul>

              {/* Right Actions */}
              <div className="flex items-center gap-2 sm:gap-6 text-[#2D2D2D]/80">
                <button
                  onClick={() => setSearchActive(true)}
                  className="p-2 hover:bg-secondary/20 rounded-full transition-all duration-300 group"
                >
                  <span className="sr-only">Search</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>

                <Link to="/profile" className="hidden sm:block p-2 hover:bg-secondary/20 rounded-full transition-all duration-300 hover:scale-110">
                  <User strokeWidth={1.2} className="w-5 h-5" />
                </Link>

                <button
                  onClick={() => setDrawerOpen(true)}
                  className="relative p-2 hover:bg-secondary/20 rounded-full transition-all duration-300 hover:scale-110"
                >
                  <ShoppingBag strokeWidth={1.2} className="w-5 h-5" />
                  {totalQuantity > 0 && (
                    <span className="absolute top-1 right-1 h-4 w-4 flex items-center justify-center text-[8px] font-bold bg-primary text-white rounded-full animate-in zoom-in-50 duration-500">
                      {totalQuantity}
                    </span>
                  )}
                </button>
              </div>
            </>
          )}
        </div>

        <MobileMenu open={open} setOpen={setOpen} toggleCartDrawer={toggleCartDrawer} />
      </nav>
      <CartDrawer drawerOpen={drawerOpen} toggleCartDrawer={toggleCartDrawer} />
    </>
  );
};

export default Navbar;
