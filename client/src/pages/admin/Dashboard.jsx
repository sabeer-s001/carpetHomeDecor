import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    Users,
    ShoppingBag,
    CircleDollarSign,
    ArrowUpRight,
    TrendingUp
} from 'lucide-react';
import { getAllOrdersForAdmin } from '../../store/admin-slice/order-slice';
import { fetchAllCustomers } from '../../store/admin-slice/customers-slice';

const Dashboard = () => {
    const dispatch = useDispatch();
    const { orderList } = useSelector((state) => state.adminOrder);
    const { customerList } = useSelector((state) => state.adminCustomers);

    useEffect(() => {
        dispatch(getAllOrdersForAdmin());
        dispatch(fetchAllCustomers());
    }, [dispatch]);

    const totalRevenue = orderList && orderList.length > 0
        ? orderList.reduce((acc, order) => acc + (order.totalAmount || 0), 0)
        : 0;

    const totalOrders = orderList ? orderList.length : 0;
    const totalCustomers = customerList ? customerList.length : 0;

    const stats = [
        { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString()}`, change: '+12.5%', icon: <CircleDollarSign className="text-emerald-500" /> },
        { label: 'Total Orders', value: totalOrders.toString(), change: '+8.2%', icon: <ShoppingBag className="text-blue-500" /> },
        { label: 'Total Customers', value: totalCustomers.toString(), change: '+15.3%', icon: <Users className="text-purple-500" /> },
        { label: 'Active Sessions', value: '89', change: '+5.7%', icon: <TrendingUp className="text-orange-500" /> },
    ];

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-gray-900 tracking-tight">Overview</h1>
                    <p className="text-gray-500 mt-1">Welcome back, here's what's happening with your store today.</p>
                </div>
                <button className="bg-primary text-white px-6 py-2.5 rounded-2xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-105 transition-all">
                    Generate Report
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div key={stat.label} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
                        <div className="flex items-start justify-between">
                            <div className="p-3 bg-gray-50 rounded-2xl group-hover:scale-110 transition-transform">
                                {stat.icon}
                            </div>
                            <span className="flex items-center text-xs font-bold text-emerald-500 bg-emerald-50 px-2 py-1 rounded-full">
                                {stat.change}
                                <ArrowUpRight className="ml-1 w-3 h-3" />
                            </span>
                        </div>
                        <div className="mt-4">
                            <h3 className="text-gray-500 text-xs font-bold uppercase tracking-widest">{stat.label}</h3>
                            <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>


        </div>
    );
};

export default Dashboard;
