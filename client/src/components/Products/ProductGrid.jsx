import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingBag, Heart, Share2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../store/cart-slice";
import { toast } from "sonner";

const ProductGrid = ({ products }) => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);

    const handleAddToCart = (e, productId, productTitle) => {
        e.preventDefault();
        if (!user) {
            toast.error("Please login to add items to cart");
            return;
        }

        dispatch(addToCart({
            userId: user.id,
            productId: productId,
            quantity: 1
        })).then((action) => {
            if (action?.payload?.success) {
                toast.success(`${productTitle} added to cart`);
            } else if (action?.error) {
                toast.error(action.payload?.message || "Failed to add to cart");
            }
        });
    };

    if (!products || products.length === 0) return null;

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((product, index) => (
                <Link key={product._id || index} to={`/product/${product._id}`} className="group block">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="space-y-4"
                    >
                        <div className="relative aspect-[4/5] w-full bg-[#F2F0EA] overflow-hidden rounded-sm group-hover:shadow-md transition-all duration-500">
                            <img
                                src={product?.image || null}
                                alt={product?.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />

                            {/* Overlay Actions */}
                            <div className="absolute top-3 right-3 flex flex-col space-y-2 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 lg:translate-x-4 lg:group-hover:translate-x-0">
                                <button
                                    onClick={(e) => handleAddToCart(e, product._id, product.title)}
                                    className="w-10 h-10 md:w-9 md:h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-sm text-gray-600 active:scale-95 touch-manipulation"
                                    aria-label="Add to cart"
                                >
                                    <ShoppingBag size={16} />
                                </button>
                                <button
                                    onClick={(e) => { e.preventDefault(); }}
                                    className="w-10 h-10 md:w-9 md:h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-sm text-gray-600 active:scale-95 touch-manipulation"
                                    aria-label="Add to wishlist"
                                >
                                    <Heart size={16} />
                                </button>
                                <button
                                    onClick={(e) => { e.preventDefault(); }}
                                    className="w-10 h-10 md:w-9 md:h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-sm text-gray-600 active:scale-95 touch-manipulation"
                                    aria-label="Share"
                                >
                                    <Share2 size={16} />
                                </button>
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            {product.category && (
                                <p className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-gray-400 group-hover:text-primary/70 transition-colors">
                                    {product.category}
                                </p>
                            )}
                            <h3 className="text-sm sm:text-base font-serif font-medium text-gray-900 group-hover:text-primary transition-colors line-clamp-1">
                                {product?.title}
                            </h3>
                            <p className="text-sm font-light text-gray-600">
                                ₹{product.price?.toLocaleString()}
                            </p>
                        </div>
                    </motion.div>
                </Link>
            ))}
        </div>
    );
};

export default ProductGrid;
