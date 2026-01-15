import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllCustomers } from '../../store/admin-slice/customers-slice';
import { Users, Mail, Calendar, Crown } from 'lucide-react';

const Customers = () => {
    const dispatch = useDispatch();
    const { customerList, isLoading } = useSelector((state) => state.adminCustomers);

    useEffect(() => {
        dispatch(fetchAllCustomers());
    }, [dispatch]);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="w-10 h-10 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-gray-900 tracking-tight">Customers</h1>
                    <p className="text-gray-500 mt-1">View and manage your customer base.</p>
                </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50/50 border-b border-gray-100">
                                <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-gray-400">Customer</th>
                                <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-gray-400">Email</th>
                                <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-gray-400">Role</th>
                                <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-gray-400">Joined Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {customerList && customerList.length > 0 ? (
                                customerList.map((customer) => (
                                    <tr key={customer._id} className="hover:bg-gray-50/30 transition-colors group">
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                                                    <Users size={20} />
                                                </div>
                                                <span className="font-bold text-gray-900">{customer.userName}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <Mail size={16} className="text-gray-400" />
                                                {customer.email}
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wide">
                                                <Crown size={12} />
                                                {customer.role}
                                            </span>
                                        </td>
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-2 text-gray-600 font-medium">
                                                <Calendar size={16} className="text-gray-400" />
                                                {customer.createdAt ? new Date(customer.createdAt).toLocaleDateString() : 'N/A'}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="px-8 py-10 text-center text-gray-400 italic">No customers found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Customers;
