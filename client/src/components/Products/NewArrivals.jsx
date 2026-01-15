import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from "framer-motion";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { useSelector, useDispatch } from 'react-redux';
import { fetchAllFilteredProducts } from '../../store/shop-slice';
import { addToCart } from '../../store/cart-slice';
import { toast } from 'sonner';

const NewArrivals = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { productList } = useSelector((state) => state.shop);

  useEffect(() => {
    dispatch(fetchAllFilteredProducts({ filterParams: {}, sortParams: "price-low-to-high" }));
  }, [dispatch]);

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

  const displayedProducts = productList ? productList.slice(0, 8) : [];

  return (
    <section className="pt-0 pb-12 md:pb-16 bg-background">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-20 gap-6">
          <div className="space-y-3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3"
            >
              <div className="h-[1px] w-8 bg-primary/30" />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif text-foreground leading-tight"
            >
              New Arrivals
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link to="/shop" className="group flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-foreground/70 hover:text-primary transition-all duration-300">
              View Collection <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>

        {/* Responsive Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10 md:gap-x-10 md:gap-y-16"
        >
          {displayedProducts.map((product, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              key={product._id}
            >
              <Link
                to={`/product/${product._id}`}
                className="group cursor-pointer flex flex-col h-full"
              >
                {/* Image Container */}
                <div className="relative aspect-[4/5] overflow-hidden bg-[#F9F8F6] rounded-xl border border-primary/5 group-hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] transition-all duration-700">
                  <img
                    src={product.image || null}
                    alt={product.title}
                    className="w-full h-full object-cover transition [transition-duration:1500ms] ease-out group-hover:scale-110"
                  />

                  {/* Elegant Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                  <button
                    onClick={(e) => handleAddToCart(e, product._id, product.title)}
                    className="
                      absolute bottom-4 right-4
                      w-10 h-10 md:w-14 md:h-14
                      bg-white text-foreground
                      flex items-center justify-center
                      rounded-full
                      shadow-xl
                      translate-y-4 opacity-0
                      group-hover:translate-y-0 group-hover:opacity-100
                      transition-all duration-500 ease-out
                      hover:bg-primary hover:text-white
                      hover:scale-110
                    "
                  >
                    <ShoppingBag size={20} className="md:w-6 md:h-6" />
                  </button>

                </div>

                {/* Info */}
                <div className="mt-6 space-y-2 flex-grow text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-2">
                    <p className="text-[9px] uppercase tracking-[0.2em] text-primary/60 font-bold">
                      {product.category}
                    </p>
                    <div className="h-[1px] w-4 bg-primary/10" />
                  </div>
                  <h3 className="text-base md:text-lg font-serif text-foreground group-hover:text-primary transition-colors duration-300 line-clamp-1">
                    {product.title}
                  </h3>
                  <p className="text-sm font-semibold text-foreground/80 tracking-tight">
                    ₹{product.price.toLocaleString()}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div >
    </section >
  );
};

export default NewArrivals;

