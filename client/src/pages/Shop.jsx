import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { X, SlidersHorizontal } from "lucide-react";
import ProductGrid from "../components/Products/ProductGrid";
import { fetchAllFilteredProducts } from "../store/shop-slice";


const categories = ["All", "Carpets", "Wallpapers", "Rugs"];

const Shop = () => {
    const location = useLocation();
    const dispatch = useDispatch();
    const { productList, isLoading } = useSelector((state) => state.shop);

    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [activeCategory, setActiveCategory] = useState("All");
    const [priceRange, setPriceRange] = useState(15000);
    const [sortBy, setSortBy] = useState("price-low-to-high");


    // Sync URL with category state
    useEffect(() => {
        const path = location.pathname.split("/")[1];
        if (path === "carpets") setActiveCategory("Carpets");
        else if (path === "wallpapers") setActiveCategory("Wallpapers");
        else if (path === "rugs") setActiveCategory("Rugs");
        else if (path === "shop") setActiveCategory("All");

        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, [location]);

    // Dispatch filter updates
    useEffect(() => {
        const searchParams = new URLSearchParams(location.search);
        const keyword = searchParams.get("keyword");

        const filterParams = {};
        if (activeCategory !== "All") {
            filterParams.category = [activeCategory];
        }
        if (keyword) {
            filterParams.keyword = keyword;
        }

        dispatch(fetchAllFilteredProducts({
            filterParams,
            sortParams: sortBy
        }));
    }, [activeCategory, sortBy, dispatch, location.search]);




    return (
        <div className="bg-background min-h-screen">
            {/* Page Header */}
            <div className=" pt-4 md:pt-4 bg-[#F2F0EA]/50 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-6 text-center space-y-4">
                    <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary">Explore Our</span>
                    <h1 className="text-4xl md:text-6xl font-serif text-gray-900 capitalize">
                        {activeCategory === "All" ? "The Shop" : activeCategory}
                    </h1>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="flex flex-col lg:flex-row gap-12">

                    {/* Desktop Sidebar Filters */}
                    <aside className="hidden lg:block w-64 space-y-10">
                        <div className="space-y-6">
                            <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 border-b border-gray-100 pb-3">Categories</h3>
                            <div className="flex flex-col space-y-3">
                                {categories.map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setActiveCategory(cat)}
                                        className={`text-sm text-left transition-colors font-light ${activeCategory === cat ? "text-primary font-medium" : "text-gray-500 hover:text-primary"}`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-6">
                            <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 border-b border-gray-100 pb-3">Price Range</h3>
                            <div className="space-y-4 px-1">
                                <input
                                    type="range"
                                    min="2000"
                                    max="15000"
                                    step="500"
                                    value={priceRange}
                                    onChange={(e) => setPriceRange(parseInt(e.target.value))}
                                    className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                                />
                                <div className="flex justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                    <span>₹2,000</span>
                                    <span className="text-primary font-bold">Up to ₹{priceRange.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Main Content Area */}
                    <div className="flex-1 space-y-8">
                        {/* Controls Line */}
                        <div className="flex items-center justify-between pb-6 border-b border-gray-50">
                            <p className="text-xs text-gray-400 font-light">
                                Showing {productList.length} results
                            </p>

                            <div className="flex items-center gap-6">
                                <button
                                    className="lg:hidden flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-gray-900"
                                    onClick={() => setIsFilterOpen(true)}
                                >
                                    <SlidersHorizontal size={14} /> Filters
                                </button>
                                <div className="hidden md:flex items-center gap-3">
                                    <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Sort By:</span>
                                    <select
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value)}
                                        className="text-xs font-medium bg-transparent focus:outline-none cursor-pointer text-gray-900"
                                    >
                                        <option value="featured">Featured</option>
                                        <option value="price-low-to-high">Price: Low to High</option>
                                        <option value="price-high-to-low">Price: High to Low</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Product Grid */}
                        <div className="min-h-[400px]">
                            {productList.length > 0 ? (
                                <ProductGrid products={productList} />
                            ) : (
                                <div className="h-64 flex flex-col items-center justify-center space-y-4">
                                    <X size={32} className="text-gray-200" />
                                    <p className="text-sm text-gray-400 font-light">No products found matching your filters.</p>
                                    <button
                                        onClick={() => { setActiveCategory("All"); setPriceRange(15000); }}
                                        className="text-[10px] uppercase tracking-widest font-bold text-primary border-b border-primary/20 hover:border-primary"
                                    >
                                        Clear All Filters
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Filter Overlay */}
            <AnimatePresence>
                {isFilterOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsFilterOpen(false)}
                            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 lg:hidden"
                        />
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed right-0 top-0 h-full w-[300px] bg-white z-[60] p-8 shadow-2xl lg:hidden"
                        >
                            <div className="flex items-center justify-between mb-10">
                                <h2 className="text-xl font-serif text-gray-900">Filters</h2>
                                <button onClick={() => setIsFilterOpen(false)} className="p-2 hover:bg-gray-50 rounded-full">
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="space-y-10">
                                <div className="space-y-6">
                                    <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 border-b border-gray-100 pb-3">Categories</h3>
                                    <div className="flex flex-col space-y-4">
                                        {categories.map(cat => (
                                            <button
                                                key={cat}
                                                onClick={() => { setActiveCategory(cat); setIsFilterOpen(false); }}
                                                className={`text-sm text-left py-1 transition-colors active:translate-x-1 duration-200 ${activeCategory === cat ? "text-primary font-bold" : "text-gray-500 font-light"}`}
                                            >
                                                {cat}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 border-b border-gray-100 pb-3">Price Range</h3>
                                    <div className="space-y-6">
                                        <div className="px-1">
                                            <input
                                                type="range"
                                                min="2000"
                                                max="15000"
                                                value={priceRange}
                                                onChange={(e) => setPriceRange(parseInt(e.target.value))}
                                                className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-primary touch-pan-x"
                                            />
                                        </div>
                                        <div className="flex justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                            <span>₹2,000</span>
                                            <span className="text-primary font-bold px-3 py-1 bg-primary/5 rounded-full">₹{priceRange.toLocaleString()}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => setIsFilterOpen(false)}
                                className="absolute bottom-8 left-8 right-8 py-5 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-[0.2em] font-bold rounded-xl active:scale-[0.98] active:bg-primary shadow-xl transition-all duration-300 touch-manipulation"
                            >
                                Apply Filters
                            </button>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Shop;
