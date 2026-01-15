import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Plus, MapPin, Phone, MessageSquare, X, Save } from "lucide-react";
import {
    addNewAddress,
    deleteAddress,
    editAddress,
    fetchAllAddresses,
} from "../../store/shop-slice/address-slice";
import AddressCard from "./AddressCard";
import { toast } from "sonner";

const initialAddressFormData = {
    address: "",
    city: "",
    phone: "",
    pincode: "",
    country: "",
    state: "",
    notes: "",
};

function Address({ setCurrentSelectedAddress, selectedId }) {
    const [formData, setFormData] = useState(initialAddressFormData);
    const [currentEditedId, setCurrentEditedId] = useState(null);
    const [isFormVisible, setIsFormVisible] = useState(false);
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { addressList } = useSelector((state) => state.address);

    function handleManageAddress(event) {
        event.preventDefault();

        if (addressList.length >= 3 && currentEditedId === null) {
            setFormData(initialAddressFormData);
            toast.error("You can add max 3 addresses");
            return;
        }

        currentEditedId !== null
            ? dispatch(
                editAddress({
                    userId: user?.id,
                    addressId: currentEditedId,
                    formData,
                })
            ).then((data) => {
                if (data?.payload?.success) {
                    dispatch(fetchAllAddresses(user?.id));
                    setCurrentEditedId(null);
                    setFormData(initialAddressFormData);
                    setIsFormVisible(false);
                    toast.success("Address updated successfully");
                }
            })
            : dispatch(
                addNewAddress({
                    ...formData,
                    userId: user?.id,
                })
            ).then((data) => {
                if (data?.payload?.success) {
                    dispatch(fetchAllAddresses(user?.id));
                    setFormData(initialAddressFormData);
                    setIsFormVisible(false);
                    toast.success("Address added successfully");
                }
            });
    }

    function handleDeleteAddress(getCurrentAddress) {
        dispatch(
            deleteAddress({ userId: user?.id, addressId: getCurrentAddress._id })
        ).then((data) => {
            if (data?.payload?.success) {
                dispatch(fetchAllAddresses(user?.id));
                toast.success("Address deleted successfully");
            }
        });
    }

    function handleEditAddress(getCuurentAddress) {
        setCurrentEditedId(getCuurentAddress?._id);
        setFormData({
            ...initialAddressFormData,
            address: getCuurentAddress?.address,
            city: getCuurentAddress?.city,
            phone: getCuurentAddress?.phone,
            pincode: getCuurentAddress?.pincode,
            country: getCuurentAddress?.country,
            state: getCuurentAddress?.state,
            notes: getCuurentAddress?.notes,
        });
        setIsFormVisible(true);
    }

    function isFormValid() {
        return Object.keys(formData)
            .filter(key => key !== 'notes')
            .map((key) => formData[key].trim() !== "")
            .every((item) => item);
    }

    useEffect(() => {
        dispatch(fetchAllAddresses(user?.id));
    }, [dispatch]);

    return (
        <div className="space-y-8">
            {/* Header section */}
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <div className="space-y-1">
                    <h3 className="text-xl font-serif text-gray-900">Delivery Addresses</h3>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                        {addressList.length} {addressList.length === 1 ? "address" : "addresses"} saved
                    </p>
                </div>
                {!isFormVisible && (
                    <button
                        onClick={() => setIsFormVisible(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-primary/5 text-primary rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-all duration-300"
                    >
                        <Plus size={14} />
                        <span>Add New</span>
                    </button>
                )}
            </div>

            {/* Grid of addresses */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {addressList && addressList.length > 0
                    ? addressList.map((singleAddressItem) => (
                        <AddressCard
                            key={singleAddressItem._id}
                            selectedId={selectedId}
                            handleDeleteAddress={handleDeleteAddress}
                            addressInfo={singleAddressItem}
                            handleEditAddress={handleEditAddress}
                            setCurrentSelectedAddress={setCurrentSelectedAddress}
                        />
                    ))
                    : !isFormVisible && (
                        <div className="md:col-span-2 lg:col-span-3 py-12 flex flex-col items-center justify-center border-2 border-dashed border-gray-100 rounded-3xl bg-white/50 space-y-4">
                            <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-gray-300">
                                <MapPin size={24} />
                            </div>
                            <p className="text-sm text-gray-400 font-light">No saved addresses found</p>
                        </div>
                    )}
            </div>

            {/* Add/Edit Form Overlay */}
            {isFormVisible && (
                <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-200/50 animate-in slide-in-from-bottom-4 duration-500">
                    <div className="flex items-center justify-between mb-8">
                        <h4 className="text-lg font-serif text-gray-900">
                            {currentEditedId !== null ? "Edit Address" : "Add New Address"}
                        </h4>
                        <button
                            onClick={() => {
                                setIsFormVisible(false);
                                setCurrentEditedId(null);
                                setFormData(initialAddressFormData);
                            }}
                            className="p-2 hover:bg-gray-50 text-gray-400 rounded-full transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <form onSubmit={handleManageAddress} className="space-y-6">
                        <div className="space-y-2 group">
                            <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold group-focus-within:text-primary transition-colors">Street Address</label>
                            <div className="relative">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                <input
                                    type="text"
                                    placeholder="Street, Room or Apartment"
                                    className="w-full pl-11 pr-5 py-4 bg-gray-50/50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all text-sm"
                                    value={formData.address}
                                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2 group">
                                <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold group-focus-within:text-primary transition-colors">City</label>
                                <input
                                    type="text"
                                    placeholder="City Name"
                                    className="w-full px-5 py-4 bg-gray-50/50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all text-sm"
                                    value={formData.city}
                                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2 group">
                                <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold group-focus-within:text-primary transition-colors">Pincode</label>
                                <input
                                    type="text"
                                    placeholder="6 Digit PIN"
                                    className="w-full px-5 py-4 bg-gray-50/50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all text-sm"
                                    value={formData.pincode}
                                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2 group">
                                <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold group-focus-within:text-primary transition-colors">Country</label>
                                <input
                                    type="text"
                                    placeholder="Country Name"
                                    className="w-full px-5 py-4 bg-gray-50/50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all text-sm"
                                    value={formData.country}
                                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2 group">
                                <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold group-focus-within:text-primary transition-colors">State</label>
                                <input
                                    type="text"
                                    placeholder="State Name"
                                    className="w-full px-5 py-4 bg-gray-50/50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all text-sm"
                                    value={formData.state}
                                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2 group">
                            <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold group-focus-within:text-primary transition-colors">Phone Number</label>
                            <div className="relative">
                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                <input
                                    type="text"
                                    placeholder="10 Digit Number"
                                    className="w-full pl-11 pr-5 py-4 bg-gray-50/50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all text-sm"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2 group">
                            <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold group-focus-within:text-primary transition-colors">Additional Notes</label>
                            <div className="relative">
                                <MessageSquare className="absolute left-4 top-4 text-gray-400" size={16} />
                                <textarea
                                    placeholder="Entry codes, Landmark, etc."
                                    rows="3"
                                    className="w-full pl-11 pr-5 py-4 bg-gray-50/50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all text-sm resize-none"
                                    value={formData.notes}
                                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                />
                            </div>
                        </div>

                        <button
                            disabled={!isFormValid()}
                            className="w-full py-4 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-[0.3em] font-bold rounded-xl hover:bg-primary disabled:opacity-50 disabled:hover:bg-[#1A1A1A] transition-all flex items-center justify-center gap-2 group"
                        >
                            <Save size={14} className="group-hover:scale-110 transition-transform" />
                            {currentEditedId !== null ? "Update Address" : "Save Address"}
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}

export default Address;
