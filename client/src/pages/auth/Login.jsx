import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { Eye, EyeOff, Mail, Lock, ArrowRight } from "lucide-react";
import { loginUser } from "../../store/auth-slice";
import { toast } from "sonner";

function AuthLogin() {
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isAuthenticated } = useSelector((state) => state.auth);

    useEffect(() => {
        if (isAuthenticated) {
            navigate("/");
        }
    }, [isAuthenticated, navigate]);

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(loginUser(formData)).then((data) => {
            if (data?.payload?.success) {
                toast.success(data?.payload?.message || "Welcome back!");
            } else {
                toast.error(data?.payload?.message || "Login failed");
            }
        });
    };


    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full max-w-md"
        >
            <div className="bg-white/70 backdrop-blur-xl p-8 md:p-12 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/20">
                <div className="text-center space-y-3 mb-10">
                    <h1 className="text-4xl font-serif text-[#1A1A1A] tracking-tight">
                        Welcome Back
                    </h1>
                    <p className="text-sm text-gray-500 font-light tracking-wide">
                        Return to your mindful residence
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Email Input */}
                    <div className="space-y-2 group">
                        <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold group-focus-within:text-primary transition-colors">
                            Email Address
                        </label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">
                                <Mail size={16} />
                            </span>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                placeholder="name@example.com"
                                className="w-full pl-11 pr-5 py-4 bg-[#F9F8F6] border border-transparent rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary/30 text-sm transition-all duration-300 placeholder:text-gray-300"
                                required
                            />
                        </div>
                    </div>

                    {/* Password Input */}
                    <div className="space-y-2 group">
                        <div className="flex justify-between items-center">
                            <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold group-focus-within:text-primary transition-colors">
                                Password
                            </label>
                            <Link to="#" className="text-[10px] uppercase tracking-widest text-primary/60 hover:text-primary transition-colors font-bold">
                                Forgot?
                            </Link>
                        </div>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">
                                <Lock size={16} />
                            </span>
                            <input
                                type={showPassword ? "text" : "password"}
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                placeholder="••••••••"
                                className="w-full pl-11 pr-12 py-4 bg-[#F9F8F6] border border-transparent rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary/30 text-sm transition-all duration-300 placeholder:text-gray-300"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary transition-colors"
                            >
                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="group w-full py-4 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-[0.3em] font-bold rounded-xl hover:bg-primary hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 active:scale-[0.98] flex items-center justify-center gap-2"
                    >
                        Sign In
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>

                <div className="mt-10 pt-8 border-t border-gray-100/50 text-center">
                    <p className="text-xs text-gray-400 font-light tracking-wide">
                        Don't have an account yet?{" "}
                        <Link
                            className="font-bold text-primary hover:text-primary/80 transition-all border-b border-primary/20 hover:border-primary"
                            to="/register"
                        >
                            Join our community
                        </Link>
                    </p>
                </div>
            </div>
        </motion.div>
    );
}

export default AuthLogin;
