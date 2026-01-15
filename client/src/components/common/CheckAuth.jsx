import { Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

function CheckAuth({ children }) {
    const { isAuthenticated, user } = useSelector((state) => state.auth);
    const location = useLocation();

    const publicPaths = ["/", "/shop", "/product", "/about", "/contact", "/carpets", "/wallpapers", "/rugs"];
    const isPublicPath = publicPaths.some(path => location.pathname === path || location.pathname.startsWith("/product/"));

    // 1. If user is NOT authenticated
    if (!isAuthenticated) {
        // Allow access to login, register, and all public paths
        if (
            location.pathname.includes("/login") ||
            location.pathname.includes("/register") ||
            isPublicPath
        ) {
            return <>{children}</>;
        }
        // Redirect to login for everything else (profile, checkout, etc.)
        return <Navigate to="/login" />;
    }

    // 2. If user IS authenticated
    if (isAuthenticated) {
        // Redirect away from login/register to home
        if (
            location.pathname.includes("/login") ||
            location.pathname.includes("/register")
        ) {
            return <Navigate to="/" />;
        }

        // 3. Admin Route Protection
        // If regular user tries to access admin routes, redirect to unauthorized/not-found or home
        if (user?.role !== "admin" && location.pathname.includes("/admin")) {
            return <Navigate to="/unauthorized" />; // You might need an unauthorized page
        }

        // If admin tries to access non-admin routes, maybe redirect to admin dashboard? 
        // (Optional: depending on requirements, usually admins can view the front-end too)
    }

    return <>{children}</>;
}

export default CheckAuth;
