import React from "react";
import { MapPin, Phone, Edit2, Trash2, CheckCircle2 } from "lucide-react";

function AddressCard({
    addressInfo,
    handleDeleteAddress,
    handleEditAddress,
    setCurrentSelectedAddress,
    selectedId,
}) {
    const isSelected = selectedId?._id === addressInfo?._id;

    return (
        <div
            onClick={
                setCurrentSelectedAddress
                    ? () => setCurrentSelectedAddress(addressInfo)
                    : null
            }
            className={`
        relative p-6 rounded-2xl border transition-all duration-300 cursor-pointer
        ${isSelected
                    ? "border-primary bg-primary/5 shadow-md scale-[1.02]"
                    : "border-gray-100 bg-white hover:border-primary/30 hover:shadow-sm"
                }
      `}
        >
            {isSelected && (
                <div className="absolute -top-2 -right-2 bg-primary text-white rounded-full p-1 shadow-lg animate-in zoom-in duration-300">
                    <CheckCircle2 size={16} />
                </div>
            )}

            <div className="space-y-4">
                <div className="flex items-start gap-3">
                    <MapPin className="text-gray-400 mt-1 shrink-0" size={18} />
                    <div className="space-y-1">
                        <p className="text-sm font-medium text-gray-900 leading-relaxed">
                            {addressInfo?.address}
                        </p>
                        <p className="text-xs text-gray-500 font-light tracking-wide">
                            {addressInfo?.city}, {addressInfo?.state}, {addressInfo?.country} - {addressInfo?.pincode}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <Phone className="text-gray-400 shrink-0" size={16} />
                    <p className="text-xs text-gray-600 font-medium italic">
                        {addressInfo?.phone}
                    </p>
                </div>

                {addressInfo?.notes && (
                    <div className="pt-2 border-t border-gray-50">
                        <p className="text-[10px] text-gray-400 font-light italic line-clamp-2">
                            Note: {addressInfo?.notes}
                        </p>
                    </div>
                )}

                <div className="pt-4 flex items-center justify-end gap-3 mt-auto">
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            handleEditAddress(addressInfo);
                        }}
                        className="p-2 text-gray-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-all"
                        title="Edit Address"
                    >
                        <Edit2 size={16} />
                    </button>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteAddress(addressInfo);
                        }}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                        title="Delete Address"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default AddressCard;
