import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Minus, Plus, ShoppingBag, Star, Heart, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import ProductGrid from './ProductGrid';


import { fetchProductDetails } from '../../store/shop-slice';
import { addToCart } from '../../store/cart-slice';

const ProductDetail = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { productDetails, productList } = useSelector((state) => state.shop);

    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('description');
    const [selectedImage, setSelectedImage] = useState(null);

    const product = productDetails || productList.find(p => p._id === id);

    const similarProducts = productList
        .filter(p => p.category === product?.category && p._id !== id)
        .slice(0, 4);

    // Consolidated images array: prefer `images` array, fallback to single `image`
    const images = product?.images && product.images.length > 0
        ? product.images
        : (product?.image ? [product.image] : []);

    // Set initial selected image when product loads
    useEffect(() => {
        if (images.length > 0) {
            setSelectedImage(images[0]);
        }
    }, [product]);

    // Scroll to top when product ID changes (navigation between products)
    useEffect(() => {
        if (id) dispatch(fetchProductDetails(id));
    }, [id, dispatch]);

    if (!product) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
        );
    }

    const handleQuantity = (type) => {
        if (type === 'dec' && quantity > 1) setQuantity(prev => prev - 1);
        if (type === 'inc' && quantity < 10) setQuantity(prev => prev + 1);
    };

    const handleAddToCart = () => {
        if (!user) {
            toast.error("Please login to add items to cart");
            return;
        }

        dispatch(addToCart({
            userId: user.id,
            productId: product?._id,
            quantity: quantity
        })).then((action) => {
            if (action?.payload?.success) {
                toast.success(`${product.title} added to cart`);
            } else if (action?.error) {
                toast.error(action.payload?.message || "Failed to add to cart");
            }
        });
    };




    return (
        <div className="bg-background min-h-screen pt-4 md:pt-12 pb-24 font-sans text-foreground">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">

                    {/* Left: Image Gallery */}
                    <div className="space-y-6 md:space-y-8 lg:sticky lg:top-24">
                        {/* Main Image */}
                        <div className="relative aspect-[4/5] w-full bg-[#F2F0EA]/30 overflow-hidden rounded-xl border border-primary/5 shadow-inner group">
                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={selectedImage}
                                    src={selectedImage || null}
                                    alt={product?.title}
                                    initial={{ opacity: 0, scale: 1.05 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 1.02 }}
                                    transition={{ duration: 0.4, ease: "easeOut" }}
                                    className="w-full h-full object-cover"
                                />
                            </AnimatePresence>

                            {/* Floating Actions */}
                            <div className="absolute top-6 right-6 flex flex-col space-y-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    className="w-11 h-11 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white transition-all shadow-md text-gray-500 hover:text-red-500"
                                >
                                    <Heart size={20} />
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    className="w-11 h-11 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white transition-all shadow-md text-gray-500 hover:text-primary"
                                >
                                    <Share2 size={20} />
                                </motion.button>
                            </div>
                        </div>

                        {/* Thumbnails */}
                        {images.length > 1 && (
                            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                                {images.map((img, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedImage(img)}
                                        className={`relative w-24 aspect-[4/5] flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all duration-300 ${selectedImage === img
                                            ? 'border-primary ring-2 ring-primary/20 scale-95'
                                            : 'border-transparent hover:border-gray-200 hover:scale-105'
                                            }`}
                                    >
                                        <img
                                            src={img}
                                            alt={`Thumbnail ${index + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                        {selectedImage === img && (
                                            <div className="absolute inset-0 bg-primary/10" />
                                        )}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right: Product Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col pt-4"
                    >
                        <div className="mb-10 space-y-6">
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="flex items-center justify-between"
                            >
                                <div className="flex items-center space-x-3">
                                    <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary/80">Hand-made Design</span>
                                    <div className="h-[1px] w-8 bg-primary/20" />
                                </div>
                                <div className="flex items-center space-x-1.5 text-amber-500 bg-amber-50 px-3 py-1.5 rounded-full">
                                    <Star size={14} fill="currentColor" />
                                    <span className="text-xs font-bold text-gray-900">{product?.rating || 0}</span>
                                    <span className="text-[10px] text-gray-400 font-medium">({product?.reviews || 0})</span>
                                </div>
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-3xl md:text-5xl lg:text-6xl font-serif text-gray-950 leading-[1.2] md:leading-[1.1] tracking-tight"
                            >
                                {product?.title}
                            </motion.h1>

                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="flex items-baseline space-x-4"
                            >
                                <p className="text-3xl font-light text-primary">₹{product?.price?.toLocaleString() || 0}</p>
                                <span className="text-xs text-green-600 font-bold uppercase tracking-widest bg-green-50 px-3 py-1 rounded-full">In Stock</span>
                            </motion.div>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-gray-500 leading-relaxed mb-12 font-light text-lg max-w-xl"
                        >
                            {product?.description}
                        </motion.div>

                        {/* Controls & Actions */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="space-y-10 mb-16"
                        >
                            <div className="flex flex-col space-y-4">
                                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400">Quantity Selection</span>
                                <div className="flex items-center gap-6">
                                    <div className="flex items-center border border-primary/10 rounded-full h-14 bg-white shadow-sm px-2">
                                        <button
                                            onClick={() => handleQuantity('dec')}
                                            className="w-10 h-10 flex items-center justify-center hover:bg-primary/5 rounded-full transition-colors text-primary"
                                            aria-label="Decrease quantity"
                                        >
                                            <Minus size={16} strokeWidth={2.5} />
                                        </button>
                                        <span className="w-10 text-center font-bold tabular-nums text-gray-900">{quantity}</span>
                                        <button
                                            onClick={() => handleQuantity('inc')}
                                            className="w-10 h-10 flex items-center justify-center hover:bg-primary/5 rounded-full transition-colors text-primary"
                                            aria-label="Increase quantity"
                                        >
                                            <Plus size={16} strokeWidth={2.5} />
                                        </button>
                                    </div>

                                    <div className="hidden md:block text-xs text-gray-400 font-light italic">
                                        Max 10 units per order
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row items-stretch gap-4 md:gap-6">
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.96 }}
                                    onClick={handleAddToCart}
                                    className="flex-1 bg-primary text-primary-foreground h-16 md:h-20 rounded-xl font-bold uppercase tracking-[0.2em] text-xs md:text-sm flex items-center justify-center space-x-4 shadow-[0_20px_40px_-10px_theme(colors.primary.DEFAULT/30%)] transition-all duration-500 touch-manipulation group px-8 md:px-12"
                                >
                                    <ShoppingBag size={20} className="md:w-6 md:h-6 group-hover:translate-y-[-2px] transition-transform" />
                                    <span>Add to Cart — ₹{(product.price * quantity).toLocaleString()}</span>
                                </motion.button>
                            </div>
                        </motion.div>

                        {/* Accordion / Content Sections */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="border-t border-primary/10"
                        >
                            {['Description', 'Dimensions', 'Shipping'].map((tab) => (
                                <div key={tab} className="border-b border-primary/10">
                                    <button
                                        onClick={() => setActiveTab(activeTab === tab.toLowerCase() ? '' : tab.toLowerCase())}
                                        className="w-full py-4 md:py-6 flex items-center justify-between group transition-colors hover:bg-primary/[0.02] px-2"
                                    >
                                        <span className="font-bold text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-gray-900">{tab}</span>
                                        <motion.div
                                            animate={{ rotate: activeTab === tab.toLowerCase() ? 135 : 0 }}
                                            className="text-primary/40 group-hover:text-primary transition-colors"
                                        >
                                            <Plus size={20} strokeWidth={1.5} />
                                        </motion.div>
                                    </button>
                                    <AnimatePresence>
                                        {activeTab === tab.toLowerCase() && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                                className="overflow-hidden"
                                            >
                                                <div className="pb-8 px-2 text-base text-gray-500 font-light leading-relaxed">
                                                    {tab === 'Description' && (
                                                        <ul className="space-y-4">
                                                            {product?.features?.map((feature, i) => (
                                                                <li key={i} className="flex items-start gap-4">
                                                                    <div className="w-1.5 h-1.5 rounded-full bg-primary/40 mt-2 flex-shrink-0" />
                                                                    <span>{feature}</span>
                                                                </li>
                                                            )) || <li>No specific features listed.</li>}
                                                        </ul>
                                                    )}
                                                    {tab === 'Dimensions' && (
                                                        <div className="flex items-center gap-4">
                                                            <div className="p-3 bg-primary/5 rounded-lg text-primary">
                                                                <Minus className="rotate-90" size={18} />
                                                            </div>
                                                            <p className="font-medium text-gray-950">{product?.dimensions || "Standard Size"}</p>
                                                        </div>
                                                    )}
                                                    {tab === 'Shipping' && (
                                                        <p className="italic border-l-2 border-primary/20 pl-4 py-2 bg-primary/[0.01]">
                                                            {product?.shipping || "Standard shipping (3-5 business days)"}
                                                        </p>
                                                    )}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </motion.div>

                    </motion.div>
                </div>

                {/* Related Products */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="mt-32 border-t border-primary/10 pt-24"
                >
                    <div className="text-center mb-16 space-y-4">
                        <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-primary/60">Curated For You</span>
                        <h3 className="text-3xl md:text-5xl font-serif text-gray-950">You May Also Like</h3>
                        <div className="w-12 h-[1px] bg-primary/20 mx-auto" />
                    </div>
                    <ProductGrid products={similarProducts} />
                </motion.div>


            </div>
        </div>
    );
};

export default ProductDetail;
