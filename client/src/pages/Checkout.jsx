import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight, CreditCard, ShieldCheck, Truck } from 'lucide-react';
import { toast } from 'sonner';
import Address from "../components/Address/Address";
import { createNewOrder } from "../store/order-slice";

const Checkout = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { cartItems, cartId } = useSelector((state) => state.cart);
    const { user, isAuthenticated } = useSelector((state) => state.auth);
    const [currentSelectedAddress, setCurrentSelectedAddress] = useState(null);

    const totalAmount = cartItems.reduce((acc, item) => acc + (item.salePrice > 0 ? item.salePrice : item.price) * item.quantity, 0);
    const shipping = 0;
    const total = totalAmount + shipping;

    const handlePlaceOrder = () => {
        if (!isAuthenticated) {
            toast.error("Please login to place an order");
            navigate("/login");
            return;
        }

        if (cartItems.length === 0) {
            toast.error("Your cart is empty");
            return;
        }

        if (currentSelectedAddress === null) {
            toast.error("Please select an address to proceed");
            return;
        }

        const orderData = {
            userId: user.id,
            cartId: cartId,
            cartItems: cartItems.map(item => ({
                productId: item.productId,
                title: item.title,
                image: item.image,
                price: item.salePrice > 0 ? item.salePrice : item.price,
                quantity: item.quantity
            })),
            addressInfo: {
                addressId: currentSelectedAddress?._id,
                address: currentSelectedAddress?.address,
                city: currentSelectedAddress?.city,
                pincode: currentSelectedAddress?.pincode,
                phone: currentSelectedAddress?.phone,
                notes: currentSelectedAddress?.notes,
                country: currentSelectedAddress?.country,
                state: currentSelectedAddress?.state
            },
            orderStatus: "pending",
            paymentMethod: "paypal",
            paymentStatus: "pending",
            totalAmount: total,
            orderDate: new Date(),
            orderUpdateDate: new Date(),
            paymentId: "",
            payerId: ""
        };

        dispatch(createNewOrder(orderData)).then((data) => {
            if (data?.payload?.success) {
                toast.success("Order initiated successfully!");
                navigate("/profile");
            } else {
                toast.error(data?.payload?.message || "Order failed");
            }
        });
    };


    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center space-y-6">
                <h2 className="text-3xl font-serif">Your cart is empty</h2>
                <Link to="/shop" className="px-8 py-3 bg-primary text-white rounded-sm text-[10px] uppercase tracking-widest font-bold">Return to Shop</Link>
            </div>
        );
    }

    return (
        <div className="bg-[#FAF9F6] min-h-screen pt-12 pb-24">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header / Breadcrumbs */}
                <div className="mb-12">
                    <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold mb-4">
                        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                        <ChevronRight size={10} />
                        <span className="text-primary">Checkout</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-serif text-gray-900">Checkout</h1>
                </div>

                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Left: Saved Addresses */}
                    <div className="flex-1 space-y-12">
                        <section className="space-y-8 animate-in fade-in duration-700">
                            <Address
                                selectedId={currentSelectedAddress}
                                setCurrentSelectedAddress={setCurrentSelectedAddress}
                            />
                        </section>

                        {/* Payment Section */}
                        <section className="space-y-8 animate-in fade-in duration-700 delay-200 border-t border-gray-100 pt-12">
                            <div className="flex items-center gap-4">
                                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">2</div>
                                <h2 className="text-xl font-serif text-gray-900 border-b border-gray-100 flex-1 pb-2">Payment</h2>
                            </div>

                            <div className="p-6 rounded-2xl bg-white border border-gray-100 space-y-6">
                                <div className="flex items-center justify-between p-4 rounded-xl border border-primary/20 bg-primary/5">
                                    <div className="flex items-center gap-4">
                                        <CreditCard className="text-primary" />
                                        <div>
                                            <p className="text-sm font-bold text-gray-900">Card Payment</p>
                                            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-light">Visa, Mastercard, AMEX</p>
                                        </div>
                                    </div>
                                    <div className="w-4 h-4 rounded-full border-4 border-primary bg-white" />
                                </div>

                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <input
                                            placeholder="Card number"
                                            className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none text-sm"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <input placeholder="MM / YY" className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none text-sm" />
                                        <input placeholder="CVC" className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none text-sm" />
                                    </div>
                                </div>
                            </div>
                        </section>

                        <button
                            onClick={handlePlaceOrder}
                            className="w-full py-5 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-[0.3em] font-bold rounded-xl hover:bg-primary transition-all shadow-xl shadow-gray-200 hover:shadow-primary/20 flex items-center justify-center gap-3 group"
                        >
                            Complete Order
                            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    {/* Right: Order Summary */}
                    <div className="w-full lg:w-[400px]">
                        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 sticky top-28">
                            <h2 className="text-xl font-serif text-gray-900 mb-8 pb-4 border-b border-gray-50">Order Summary</h2>

                            <div className="space-y-6 mb-8">
                                {cartItems.map(item => (
                                    <div key={item.productId} className="flex gap-4">
                                        <div className="w-20 h-24 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0">
                                            <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1 space-y-1">
                                            <h3 className="text-sm font-medium text-gray-900 line-clamp-1">{item.title}</h3>
                                            <p className="text-xs text-gray-400 font-light tracking-wide italic">Qty: {item.quantity}</p>
                                            <p className="text-sm font-bold text-primary mt-2">₹{(item.salePrice > 0 ? item.salePrice : item.price).toLocaleString()}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-4 pt-6 border-t border-gray-50">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400 font-light">Subtotal</span>
                                    <span className="text-gray-900 font-medium">₹{totalAmount.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400 font-light">Shipping</span>
                                    <span className="text-green-500 font-bold uppercase text-[10px] tracking-widest mt-1">Free</span>
                                </div>
                                <div className="flex justify-between pt-4 border-t border-gray-100">
                                    <span className="text-lg font-serif text-gray-900">Total</span>
                                    <span className="text-lg font-serif text-primary">₹{total.toLocaleString()}</span>
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t border-gray-50 space-y-4">
                                <div className="flex items-center gap-3 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                                    <ShieldCheck size={16} className="text-green-500" />
                                    Secure Payment Guaranteed
                                </div>
                                <div className="flex items-center gap-3 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                                    <Truck size={16} className="text-primary" />
                                    Free mindful delivery in 5-7 days
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
