import { Outlet } from "react-router-dom";
import logo from "../../assets/logo_new.svg";

function AuthLayout() {
    return (
        <div className="flex min-h-screen w-full bg-[#F9F8F6]">
            <div className="hidden lg:flex items-center justify-center bg-[#111] w-1/2 px-12 relative overflow-hidden">
                <div className="max-w-md space-y-6 text-center z-10">
                    <h1 className="text-4xl font-serif text-white tracking-tight">
                        Welcome to Carpet Home Decor
                    </h1>
                    <p className="text-gray-400 font-light">
                        Expertly crafted carpets and decor for your mindful sanctuary.
                    </p>
                </div>
                {/* Subtle decorative elements for Japandi feel */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#B89B5E]/10 rounded-full blur-3xl -mr-32 -mt-32" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#B89B5E]/5 rounded-full blur-3xl -ml-32 -mb-32" />
            </div>
            <div className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
                <div className="w-full max-w-md space-y-8">
                    <div className="flex justify-center lg:hidden">
                        <img src={logo} alt="Logo" className="h-10 w-auto" />
                    </div>
                    <Outlet />
                </div>
            </div>
        </div>
    );
}

export default AuthLayout;
