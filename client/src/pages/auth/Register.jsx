import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../../store/auth-slice";
import { toast } from "sonner";

function AuthRegister() {
    const [formData, setFormData] = useState({
        userName: "",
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
        dispatch(registerUser(formData)).then((data) => {
            if (data?.payload?.success) {
                toast.success(data?.payload?.message || "Registration successful!");
                navigate("/login");
            } else {
                toast.error(data?.payload?.message || "Registration failed");
            }
        });
    };


    return (
        <div className="mx-auto w-full max-w-md space-y-8 bg-white/50 backdrop-blur-sm p-8 md:p-10 rounded-xl shadow-sm border border-gray-100/50">
            <div className="text-center space-y-2">
                <h1 className="text-4xl font-serif text-[#2D2D2D] tracking-tight">
                    Join Us
                </h1>
                <p className="text-sm text-gray-500 font-light tracking-wide">
                    Already part of the family?{" "}
                    <Link
                        className="font-medium text-primary hover:text-primary/80 transition-all border-b border-primary/20 hover:border-primary"
                        to="/login"
                    >
                        Login here
                    </Link>
                </p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2 group">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold group-focus-within:text-primary transition-colors">
                        User Name
                    </label>
                    <input
                        type="text"
                        value={formData.userName}
                        onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
                        placeholder="Your unique name"
                        className="w-full px-5 py-3.5 bg-gray-50/50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary text-sm transition-all duration-300 placeholder:text-gray-300"
                        required
                    />
                </div>
                <div className="space-y-2 group">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold group-focus-within:text-primary transition-colors">
                        Email Address
                    </label>
                    <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="hello@example.com"
                        className="w-full px-5 py-3.5 bg-gray-50/50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary text-sm transition-all duration-300 placeholder:text-gray-300"
                        required
                    />
                </div>
                <div className="space-y-2 group">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold group-focus-within:text-primary transition-colors">
                        Password
                    </label>
                    <input
                        type="password"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        placeholder="••••••••"
                        className="w-full px-5 py-3.5 bg-gray-50/50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary text-sm transition-all duration-300 placeholder:text-gray-300"
                        required
                    />
                </div>
                <div className="pt-2">
                    <p className="text-[10px] text-gray-400 font-light leading-relaxed">
                        By creating an account, you agree to our <Link to="#" className="underline">Terms of Service</Link> and <Link to="#" className="underline">Privacy Policy</Link>.
                    </p>
                </div>
                <button
                    type="submit"
                    className="w-full py-4 bg-[#2D2D2D] text-white text-[10px] uppercase tracking-[0.3em] font-bold rounded-lg hover:bg-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-500 active:scale-[0.98]"
                >
                    Create Account
                </button>
            </form>
        </div>
    );
}

export default AuthRegister;
