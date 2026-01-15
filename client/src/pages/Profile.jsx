import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { User, Package, MapPin, LogOut, ChevronRight, Edit2, X } from "lucide-react";
import { logoutUser } from "../store/auth-slice";
import { useNavigate, Link } from "react-router-dom";
import { getAllOrdersByUserId } from "../store/order-slice";
import Address from "../components/Address/Address";

const Profile = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);
    const { orderList } = useSelector((state) => state.order);
    const [activeTab, setActiveTab] = useState("account");
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [openDetailsModal, setOpenDetailsModal] = useState(false);

    useEffect(() => {
        if (user?.id) {
            dispatch(getAllOrdersByUserId(user.id));
        }
    }, [user, dispatch]);

    const handleLogout = () => {
        dispatch(logoutUser());
        navigate("/");
    };

    const tabs = [
        { id: "account", label: "Profile", icon: User },
        { id: "orders", label: "My Orders", icon: Package },
    ];

    const userData = {
        name: user?.userName || "Antigravity User",
        email: user?.email || "user@example.com",
    };

    if (!user) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center space-y-6">
                <h2 className="text-3xl font-serif">Please login to view profile</h2>
                <Link to="/login" className="px-8 py-3 bg-primary text-white rounded-sm text-[10px] uppercase tracking-widest font-bold">Sign In</Link>
            </div>
        );
    }

    return (
        <div className="bg-[#FAF9F6] min-h-screen pt-4 md:pt-12 pb-24">
            <div className="max-w-7xl mx-auto px-4 md:px-6">
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                    {/* Sidebar / Navigation */}
                    <div className="w-full lg:w-1/4">
                        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
                            {/* Profile Summary - Compact on mobile */}
                            <div className="flex items-center gap-4 mb-8 lg:mb-10">
                                <div className="w-12 h-12 lg:w-16 lg:h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary text-lg lg:text-2xl font-serif">
                                    {userData.name.charAt(0)}
                                </div>
                                <div>
                                    <h2 className="text-lg lg:text-xl font-serif text-gray-900 leading-tight">{userData.name}</h2>
                                    <p className="text-[10px] lg:text-xs text-gray-400 font-light mt-0.5">Member since {userData.joined}</p>
                                </div>
                            </div>

                            {/* Navigation - Horizontal scroll on mobile, Vertical on desktop */}
                            <nav className="flex lg:flex-col overflow-x-auto lg:overflow-visible -mx-2 lg:mx-0 px-2 lg:px-0 pb-2 lg:pb-0 scrollbar-hide space-x-2 lg:space-x-0 lg:space-y-2">
                                {tabs.map((tab) => {
                                    const Icon = tab.icon;
                                    return (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`flex items-center justify-between whitespace-nowrap px-4 py-2.5 lg:py-3.5 rounded-xl transition-all duration-300 group flex-shrink-0 lg:flex-shrink ${activeTab === tab.id ? "bg-primary text-white shadow-lg shadow-primary/20" : "hover:bg-gray-50 text-gray-500 hover:text-primary border border-gray-50 lg:border-transparent"}`}
                                        >
                                            <div className="flex items-center gap-2 lg:gap-3">
                                                <Icon size={16} className="lg:w-[18px] lg:h-[18px]" />
                                                <span className="text-[9px] lg:text-[10px] uppercase tracking-[0.15em] lg:tracking-[0.2em] font-bold">{tab.label}</span>
                                            </div>
                                            <ChevronRight size={14} className={`hidden lg:block transition-transform duration-300 ${activeTab === tab.id ? "translate-x-1" : "group-hover:translate-x-1"}`} />
                                        </button>
                                    );
                                })}
                                <div className="lg:mt-6 pt-0 lg:pt-6 border-l lg:border-l-0 lg:border-t border-gray-100 pl-2 lg:pl-0 flex items-center">
                                    <button
                                        onClick={handleLogout}
                                        className="flex items-center gap-2 lg:gap-3 px-4 py-2.5 lg:py-3.5 text-red-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all duration-300 group whitespace-nowrap"
                                    >
                                        <LogOut size={16} className="lg:w-[18px] lg:h-[18px]" />
                                        <span className="text-[9px] lg:text-[10px] uppercase tracking-[0.15em] lg:tracking-[0.2em] font-bold">Sign Out</span>
                                    </button>
                                </div>
                            </nav>
                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="flex-1">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.4 }}
                                className="bg-white rounded-2xl p-6 md:p-12 shadow-sm border border-gray-100 min-h-[400px] lg:min-h-[500px]"
                            >
                                {activeTab === "account" && (
                                    <div className="space-y-20">
                                        {/* Account Details */}
                                        <div className="space-y-12">
                                            <div className="flex justify-between items-end border-b border-gray-50 pb-6">
                                                <div>
                                                    <span className="text-[9px] lg:text-[10px] uppercase tracking-[0.3em] text-primary font-bold">Personal</span>
                                                    <h1 className="text-2xl lg:text-4xl font-serif text-gray-900 mt-1 lg:mt-2">Account Details</h1>
                                                </div>
                                                <button className="flex items-center gap-2 text-primary hover:text-primary/70 transition-colors">
                                                    <Edit2 size={16} />
                                                    <span className="text-[10px] font-bold uppercase tracking-widest">Edit</span>
                                                </button>
                                            </div>

                                            <div className="grid md:grid-cols-2 gap-10">
                                                <div className="space-y-1.5">
                                                    <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold">Full Name</p>
                                                    <p className="text-lg font-light text-gray-600">{userData.name}</p>
                                                </div>
                                                <div className="space-y-1.5">
                                                    <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold">Email Address</p>
                                                    <p className="text-lg font-light text-gray-600">{userData.email}</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Saved Addresses */}
                                        <div className="space-y-8">
                                            <Address />
                                        </div>
                                    </div>
                                )}

                                {activeTab === "orders" && (
                                    <div className="space-y-8">
                                        <div className="border-b border-gray-50 pb-6">
                                            <span className="text-[9px] lg:text-[10px] uppercase tracking-[0.3em] text-primary font-bold">History</span>
                                            <h1 className="text-2xl lg:text-4xl font-serif text-gray-900 mt-1 lg:mt-2">Order History</h1>
                                        </div>

                                        <div className="space-y-4">
                                            {orderList.length > 0 ? (
                                                orderList.map((order) => (
                                                    <div key={order._id} className="p-6 rounded-2xl bg-gray-50/50 border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-primary/20 transition-colors">
                                                        <div className="flex items-center gap-4">
                                                            <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden shrink-0 border border-gray-200">
                                                                <img
                                                                    src={order.cartItems?.[0]?.image}
                                                                    alt={order.cartItems?.[0]?.title}
                                                                    className="w-full h-full object-cover"
                                                                />
                                                            </div>
                                                            <div className="space-y-1">
                                                                <p className="text-sm font-bold text-gray-900 line-clamp-1">{order.cartItems?.[0]?.title}</p>
                                                                <div className="flex items-center gap-2 text-xs text-gray-500 font-light">
                                                                    <span>Qty: {order.cartItems?.[0]?.quantity}</span>
                                                                    {order.cartItems?.length > 1 && (
                                                                        <>
                                                                            <span>•</span>
                                                                            <span className="text-primary font-medium">
                                                                                + {order.cartItems.length - 1} more item{order.cartItems.length - 1 > 1 ? 's' : ''}
                                                                            </span>
                                                                        </>
                                                                    )}
                                                                </div>
                                                                <p className="text-[10px] text-gray-400 font-light uppercase tracking-wider">
                                                                    Order #{order._id.slice(-6)} • {new Date(order.orderDate).toLocaleDateString()}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                                                            <div className="text-right">
                                                                <p className="text-sm font-medium text-gray-900">₹{order.totalAmount.toLocaleString()}</p>
                                                                <p className={`text-[10px] font-bold uppercase tracking-widest mt-1 ${order.orderStatus === "Confirmed" ? "text-green-500" : "text-amber-500"}`}>
                                                                    {order.orderStatus}
                                                                </p>
                                                            </div>
                                                            <button
                                                                onClick={() => {
                                                                    setSelectedOrder(order);
                                                                    setOpenDetailsModal(true);
                                                                }}
                                                                className="p-2 hover:bg-white rounded-full transition-all border border-transparent hover:border-gray-100 shadow-sm"
                                                            >
                                                                <ChevronRight size={18} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))
                                            ) : (
                                                <div className="text-center py-12">
                                                    <p className="text-gray-400 italic">No orders found yet</p>
                                                    <Link to="/shop" className="text-primary text-xs font-bold uppercase tracking-widest mt-4 inline-block border-b border-primary/20">Start Shopping</Link>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* Order Details Modal */}
            {openDetailsModal && selectedOrder && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-8 shadow-2xl relative animate-in fade-in zoom-in duration-300">
                        <button
                            onClick={() => {
                                setOpenDetailsModal(false);
                                setSelectedOrder(null);
                            }}
                            className="absolute top-6 right-6 p-2 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <span className="sr-only">Close</span>
                            <X size={24} />
                        </button>

                        <div className="flex flex-col gap-8">
                            <div className="border-b pb-6">
                                <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold">Details</span>
                                <h2 className="text-3xl font-serif font-bold text-gray-900 mt-2">Order #{selectedOrder._id.slice(-6)}</h2>
                                <p className="text-gray-500 text-xs mt-1">Placed on {new Date(selectedOrder.orderDate).toLocaleDateString()}</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div className="space-y-4">
                                    <h3 className="font-bold text-gray-900 uppercase tracking-widest text-[10px] border-b pb-3">Status & Payment</h3>
                                    <div className="space-y-3 text-sm text-gray-600">
                                        <div className="flex justify-between">
                                            <span className="text-gray-400">Status:</span>
                                            <span className={`font-bold uppercase tracking-wider text-[10px] ${selectedOrder.orderStatus === 'Confirmed' ? 'text-green-600' : 'text-amber-600'}`}>{selectedOrder.orderStatus}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-400">Method:</span>
                                            <span className="font-medium text-gray-900 uppercase text-[10px]">{selectedOrder.paymentMethod}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h3 className="font-bold text-gray-900 uppercase tracking-widest text-[10px] border-b pb-3">Shipping Address</h3>
                                    <div className="space-y-1 text-sm text-gray-600 font-light">
                                        <p className="font-semibold text-gray-900 mb-1">{userData.name}</p>
                                        <p>{selectedOrder.addressInfo?.address}</p>
                                        <p>{selectedOrder.addressInfo?.city}, {selectedOrder.addressInfo?.state}</p>
                                        <p>{selectedOrder.addressInfo?.country}, {selectedOrder.addressInfo?.pincode}</p>
                                        <p className="pt-2 italic text-xs">{selectedOrder.addressInfo?.phone}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="font-bold text-gray-900 uppercase tracking-widest text-[10px] border-b pb-3">Items</h3>
                                <div className="space-y-4">
                                    {selectedOrder.cartItems && selectedOrder.cartItems.map((item, index) => (
                                        <div key={index} className="flex items-center justify-between group">
                                            <div className="flex items-center gap-4">
                                                <div className="w-16 h-20 bg-gray-50 rounded-lg overflow-hidden border border-gray-100">
                                                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                                </div>
                                                <div className="space-y-1">
                                                    <p className="font-bold text-gray-900 text-sm">{item.title}</p>
                                                    <p className="text-[10px] text-gray-400 font-light">Quantity: {item.quantity} × ₹{item.price}</p>
                                                </div>
                                            </div>
                                            <p className="font-bold text-gray-900">₹{(item.price * item.quantity).toLocaleString()}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-8 border-t">
                                <div className="flex justify-between items-end">
                                    <div>
                                        <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Total Amount</p>
                                        <p className="text-3xl font-serif font-bold text-primary mt-1">₹{selectedOrder.totalAmount.toLocaleString()}</p>
                                    </div>
                                    <button
                                        onClick={() => {
                                            setOpenDetailsModal(false);
                                            setSelectedOrder(null);
                                        }}
                                        className="px-8 py-3 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-widest font-bold rounded-xl hover:bg-primary transition-all shadow-xl shadow-gray-200"
                                    >
                                        Close
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Profile;

