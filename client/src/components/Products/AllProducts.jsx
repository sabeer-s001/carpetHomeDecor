import React, { useEffect } from 'react';
import { motion } from "framer-motion";
import { useSelector, useDispatch } from 'react-redux';
import { fetchAllFilteredProducts } from '../../store/shop-slice';
import ProductGrid from './ProductGrid';

const AllProducts = () => {
    const dispatch = useDispatch();
    const { productList } = useSelector((state) => state.shop);

    // Filter out New Arrivals (first 8) and reverse the rest
    const displayedProducts = productList && productList.length > 0
        ? productList.slice(8).reverse()
        : [];

    // We assume the data is already fetched by NewArrivals or other components.
    // But to be safe and ensure data availability if this component is used independently:
    useEffect(() => {
        dispatch(fetchAllFilteredProducts({ filterParams: {}, sortParams: "price-low-to-high" }));
    }, [dispatch]);

    return (
        <section className="py-12 md:py-20 bg-background">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-16 gap-6">
                    <div className="space-y-3">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-3"
                        >
                            <div className="h-[1px] w-8 bg-primary/30" />
                            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary/60">
                                Complete Collection
                            </span>
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-3xl md:text-5xl font-serif text-foreground leading-tight"
                        >
                            All Products
                        </motion.h2>
                    </div>
                </div>

                <ProductGrid products={displayedProducts} />
            </div>
        </section>
    );
};

export default AllProducts;
