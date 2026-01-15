import React, { useEffect } from 'react';
import { ShoppingBag, Search, Eye, Download } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { getAllOrdersForAdmin, updateOrderStatus } from '../../store/admin-slice/order-slice';
import { toast } from 'sonner';

const Orders = () => {
    const dispatch = useDispatch();
    const { orderList, isLoading } = useSelector((state) => state.adminOrder);

    useEffect(() => {
        dispatch(getAllOrdersForAdmin());
    }, [dispatch]);

    const handleStatusUpdate = (id, newStatus) => {
        dispatch(updateOrderStatus({ id, orderStatus: newStatus })).then((data) => {
            if (data?.payload?.success) {
                dispatch(getAllOrdersForAdmin());
                toast.success("Order status updated");
            }
        });
    };

    const [openDetailsDialog, setOpenDetailsDialog] = React.useState(false);
    const [selectedOrder, setSelectedOrder] = React.useState(null);

    const handleFetchOrderDetails = (order) => {
        setSelectedOrder(order);
        setOpenDetailsDialog(true);
    };

    return (
        <div className="space-y-8 relative">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-gray-900 tracking-tight">Orders</h1>
                    <p className="text-gray-500 mt-1">Track and manage your customer orders.</p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={() => dispatch(getAllOrdersForAdmin())}
                        className="bg-primary text-white flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all"
                    >
                        Refresh
                    </button>
                </div>
            </div>

            {/* Orders Table */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50/50 border-b border-gray-100">
                                <th className="px-6 py-5 text-xs font-bold uppercase tracking-widest text-gray-400">Order ID</th>
                                <th className="px-6 py-5 text-xs font-bold uppercase tracking-widest text-gray-400">Customer Details</th>
                                <th className="px-6 py-5 text-xs font-bold uppercase tracking-widest text-gray-400">Order Items</th>
                                <th className="px-6 py-5 text-xs font-bold uppercase tracking-widest text-gray-400">Total Amount</th>
                                <th className="px-6 py-5 text-xs font-bold uppercase tracking-widest text-gray-400">Status</th>
                                <th className="px-6 py-5 text-xs font-bold uppercase tracking-widest text-gray-400 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {orderList && orderList.length > 0 ? (
                                orderList.map((order) => (
                                    <tr key={order._id} className="hover:bg-gray-50/30 transition-colors">
                                        <td className="px-6 py-5 align-top">
                                            <div className="flex flex-col gap-1">
                                                <span className="font-bold text-gray-950 text-xs">{order._id}</span>
                                                <span className="text-[10px] text-gray-400">{new Date(order.orderDate).toLocaleDateString()}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 align-top">
                                            <div className="flex flex-col gap-1">
                                                <span className="font-bold text-gray-900 text-sm">{order.userName}</span>
                                                <span className="text-xs text-gray-500">{order.addressInfo?.phone}</span>
                                                <span className="text-xs text-gray-400 line-clamp-2 max-w-[200px]">
                                                    {order.addressInfo?.address}, {order.addressInfo?.city}, {order.addressInfo?.state}, {order.addressInfo?.country}, {order.addressInfo?.pincode}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 align-top">
                                            <div className="flex flex-col gap-2">
                                                {order.cartItems && order.cartItems.map((item, index) => (
                                                    <div key={index} className="flex items-center gap-2">
                                                        <div className="w-8 h-8 rounded bg-gray-100 shrink-0 overflow-hidden">
                                                            <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                                        </div>
                                                        <div className="flex flex-col">
                                                            <span className="text-xs font-medium text-gray-900 line-clamp-1 max-w-[150px]">{item.title}</span>
                                                            <span className="text-[10px] text-gray-500">Qty: {item.quantity}</span>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 align-top font-bold text-gray-900">₹{order.totalAmount}</td>
                                        <td className="px-6 py-5 align-top">
                                            <select
                                                value={order.orderStatus}
                                                onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                                                className={`bg-white border rounded-lg px-2 py-1 text-[10px] font-bold uppercase tracking-widest outline-none cursor-pointer
                                                    ${order.orderStatus === 'Confirmed' ? 'border-green-200 text-green-700 bg-green-50' :
                                                        order.orderStatus === 'Pending' ? 'border-yellow-200 text-yellow-700 bg-yellow-50' :
                                                            order.orderStatus === 'Cancelled' ? 'border-red-200 text-red-700 bg-red-50' :
                                                                'border-gray-200 text-gray-600'
                                                    }`}
                                            >
                                                <option value="Pending">Pending</option>
                                                <option value="Confirmed">Confirmed</option>
                                                <option value="In Shipping">In Shipping</option>
                                                <option value="Delivered">Delivered</option>
                                                <option value="Rejected">Rejected</option>
                                                <option value="Cancelled">Cancelled</option>
                                            </select>
                                        </td>
                                        <td className="px-6 py-5 align-top text-right">
                                            <button
                                                onClick={() => handleFetchOrderDetails(order)}
                                                className="inline-flex items-center gap-2 p-2 bg-gray-50 text-gray-500 rounded-lg hover:bg-primary hover:text-white transition-all transform hover:scale-105 active:scale-95"
                                            >
                                                <Eye size={16} strokeWidth={1.5} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="px-8 py-10 text-center text-gray-400 italic">No orders found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Order Details Modal */}
            {openDetailsDialog && selectedOrder && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-8 shadow-2xl relative animate-in fade-in zoom-in duration-200">
                        <button
                            onClick={() => {
                                setOpenDetailsDialog(false);
                                setSelectedOrder(null);
                            }}
                            className="absolute top-6 right-6 p-2 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <span className="sr-only">Close</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                        </button>

                        <div className="flex flex-col gap-6">
                            <div className="border-b pb-4">
                                <h2 className="text-2xl font-serif font-bold text-gray-900">Order Details</h2>
                                <p className="text-gray-500 text-sm mt-1">Order ID: #{selectedOrder._id}</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <h3 className="font-bold text-gray-900 uppercase tracking-widest text-xs border-b pb-2">Customer Information</h3>
                                    <div className="space-y-1 text-sm text-gray-600">
                                        <p><span className="font-semibold text-gray-900">Name:</span> {selectedOrder.userName}</p>
                                        <p><span className="font-semibold text-gray-900">Email:</span> {selectedOrder.email || 'N/A'}</p>
                                        <p><span className="font-semibold text-gray-900">Phone:</span> {selectedOrder.addressInfo?.phone}</p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h3 className="font-bold text-gray-900 uppercase tracking-widest text-xs border-b pb-2">Shipping Address</h3>
                                    <div className="space-y-1 text-sm text-gray-600">
                                        <p>{selectedOrder.addressInfo?.address}</p>
                                        <p>{selectedOrder.addressInfo?.city}, {selectedOrder.addressInfo?.state}</p>
                                        <p>{selectedOrder.addressInfo?.country}, {selectedOrder.addressInfo?.pincode}</p>
                                        {selectedOrder.addressInfo?.notes && (
                                            <p className="mt-2 text-xs italic bg-gray-50 p-2 rounded">Note: {selectedOrder.addressInfo.notes}</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="font-bold text-gray-900 uppercase tracking-widest text-xs border-b pb-2">Order Items</h3>
                                <div className="space-y-3">
                                    {selectedOrder.cartItems && selectedOrder.cartItems.map((item, index) => (
                                        <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-xl">
                                            <div className="flex items-center gap-4">
                                                <div className="w-16 h-16 bg-white rounded-lg p-1 overflow-hidden border border-gray-100">
                                                    <img src={item.image} alt={item.title} className="w-full h-full object-cover rounded" />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-gray-900 text-sm">{item.title}</p>
                                                    <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                                                </div>
                                            </div>
                                            <p className="font-bold text-gray-900">₹{item.price}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex justify-end pt-4 border-t">
                                <div className="text-right space-y-1">
                                    <p className="text-sm text-gray-500">Total Amount</p>
                                    <p className="text-2xl font-serif font-bold text-primary">₹{selectedOrder.totalAmount}</p>
                                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider
                                        ${selectedOrder.orderStatus === 'Confirmed' ? 'bg-green-100 text-green-700' :
                                            selectedOrder.orderStatus === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                                                'bg-gray-100 text-gray-600'}`}>
                                        {selectedOrder.orderStatus}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Orders;

