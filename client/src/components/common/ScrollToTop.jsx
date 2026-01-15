import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        // If there's a hash, don't scroll to top as the component should handle anchor scrolling
        if (hash) return;

        // Set scroll restoration to manual
        if ('scrollRestoration' in window.history) {
            window.history.scrollRestoration = 'manual';
        }

        const timer = setTimeout(() => {
            window.scrollTo({
                top: 0,
                left: 0,
                behavior: 'auto'
            });
        }, 0);

        return () => clearTimeout(timer);
    }, [pathname, hash]);

    return null;
};

export default ScrollToTop;
