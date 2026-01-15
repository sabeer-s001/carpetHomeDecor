import React, { useEffect, useState } from 'react';
import { Plus, Search, Filter, MoreVertical, Edit, Trash2, X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllProducts, deleteProduct, addNewProduct, editProduct } from '../../store/admin-slice/products-slice';
import { toast } from 'sonner';
import ProductImageUpload from '../../components/Admin/ProductImageUpload';

const initialFormData = {
    image: null,
    title: '',
    description: '',
    category: '',
    brand: '',
    price: '',
    salePrice: '',
    totalStock: '',
    averageReview: 0,
    features: '',
    dimensions: '',
    shipping: ''
};

const Products = () => {
    const [openCreateProductsDialog, setOpenCreateProductsDialog] = useState(false);
    const [formData, setFormData] = useState(initialFormData);
    const [currentEditedId, setCurrentEditedId] = useState(null);
    const [imageFiles, setImageFiles] = useState([]);
    const [uploadedImageUrls, setUploadedImageUrls] = useState([]);
    const [imageLoadingState, setImageLoadingState] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");

    const dispatch = useDispatch();
    const { productList, isLoading } = useSelector((state) => state.adminProducts);

    const filteredProducts = productList && productList.length > 0
        ? productList.filter(product =>
            product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.category.toLowerCase().includes(searchTerm.toLowerCase())
        )
        : [];

    useEffect(() => {
        dispatch(fetchAllProducts()).then((data) => {
            if (!data?.payload?.success) {
                console.error("Fetch Products Failed:", data);
                toast.error(data?.payload?.message || "Failed to fetch products");
            }
        });
    }, [dispatch]);

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            dispatch(deleteProduct(id)).then((data) => {
                if (data?.payload?.success) {
                    dispatch(fetchAllProducts());
                    toast.success("Product deleted successfully");
                }
            });
        }
    };

    const onSubmit = (e) => {
        e.preventDefault();

        // Convert features string back to array if it is a string
        const processedFormData = {
            ...formData,
            features: typeof formData.features === 'string'
                ? formData.features.split(',').map(f => f.trim()).filter(f => f !== '')
                : formData.features
        };

        // Ensure images array is populated either from new uploads or existing ones
        const finalImages = uploadedImageUrls;

        if (currentEditedId !== null) {
            dispatch(editProduct({ id: currentEditedId, formData: { ...processedFormData, images: finalImages } })).then((data) => {
                if (data?.payload?.success) {
                    dispatch(fetchAllProducts());
                    setFormData(initialFormData);
                    setOpenCreateProductsDialog(false);
                    setCurrentEditedId(null);
                    setUploadedImageUrls([]);
                    setImageFiles([]);
                    toast.success("Product updated successfully");
                } else {
                    console.error("Edit Product Failed:", data);
                    toast.error(data?.payload?.message || "Failed to edit product");
                }
            });
        } else {
            dispatch(addNewProduct({ ...processedFormData, images: finalImages })).then((data) => {
                if (data?.payload?.success) {
                    dispatch(fetchAllProducts());
                    setFormData(initialFormData);
                    setOpenCreateProductsDialog(false);
                    setUploadedImageUrls([]);
                    setImageFiles([]);
                    toast.success("Product added successfully");
                } else {
                    console.error("Add Product Failed:", data);
                    toast.error(data?.payload?.message || "Failed to add product");
                }
            });
        }
    };

    return (
        <div className="space-y-8 relative">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-gray-900 tracking-tight">Products</h1>
                    <p className="text-gray-500 mt-1">Manage your inventory and product listings.</p>
                </div>
                <button
                    onClick={() => {
                        setOpenCreateProductsDialog(true);
                        setCurrentEditedId(null);
                        setFormData(initialFormData);
                        setUploadedImageUrls([]);
                        setImageFiles([]);
                    }}
                    className="bg-primary text-white flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-primary/20 hover:translate-y-[-2px] transition-all"
                >
                    <Plus size={18} />
                    Add New Product
                </button>
            </div>

            {/* Add/Edit Product Modal - Simple implementation for now */}
            {openCreateProductsDialog && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-8 shadow-2xl relative">
                        <button
                            onClick={() => {
                                setOpenCreateProductsDialog(false);
                                setCurrentEditedId(null);
                            }}
                            className="absolute top-6 right-6 p-2 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <X size={24} />
                        </button>
                        <h2 className="text-2xl font-serif font-bold text-gray-900 mb-8">
                            {currentEditedId !== null ? 'Edit Product' : 'Add New Product'}
                        </h2>
                        <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="col-span-2">
                                <ProductImageUpload
                                    imageFiles={imageFiles}
                                    setImageFiles={setImageFiles}
                                    uploadedImageUrls={uploadedImageUrls}
                                    setUploadedImageUrls={setUploadedImageUrls}
                                    setImageLoadingState={setImageLoadingState}
                                    imageLoadingState={imageLoadingState}
                                    isEditMode={currentEditedId !== null}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Title</label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full bg-gray-50 border-transparent focus:bg-white focus:ring-1 focus:ring-primary/10 rounded-xl py-3 px-4"
                                    placeholder="Product title"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Category</label>
                                <select
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className="w-full bg-gray-50 border-transparent focus:bg-white focus:ring-1 focus:ring-primary/10 rounded-xl py-3 px-4"
                                    required
                                >
                                    <option value="">Select Category</option>
                                    <option value="Carpets">Carpets</option>
                                    <option value="Wallpapers">Wallpapers</option>
                                    <option value="Rugs">Rugs</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Price</label>
                                <input
                                    type="number"
                                    value={formData.price}
                                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                    className="w-full bg-gray-50 border-transparent focus:bg-white focus:ring-1 focus:ring-primary/10 rounded-xl py-3 px-4"
                                    placeholder="0"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Total Stock</label>
                                <input
                                    type="number"
                                    value={formData.totalStock}
                                    onChange={(e) => setFormData({ ...formData, totalStock: e.target.value })}
                                    className="w-full bg-gray-50 border-transparent focus:bg-white focus:ring-1 focus:ring-primary/10 rounded-xl py-3 px-4"
                                    placeholder="0"
                                    required
                                />
                            </div>
                            <div className="col-span-2 space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full bg-gray-50 border-transparent focus:bg-white focus:ring-1 focus:ring-primary/10 rounded-xl py-3 px-4 min-h-[100px]"
                                    placeholder="Product description"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Dimensions</label>
                                <input
                                    type="text"
                                    value={formData.dimensions}
                                    onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
                                    className="w-full bg-gray-50 border-transparent focus:bg-white focus:ring-1 focus:ring-primary/10 rounded-xl py-3 px-4"
                                    placeholder="e.g. 5x7 ft"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Shipping Info</label>
                                <input
                                    type="text"
                                    value={formData.shipping}
                                    onChange={(e) => setFormData({ ...formData, shipping: e.target.value })}
                                    className="w-full bg-gray-50 border-transparent focus:bg-white focus:ring-1 focus:ring-primary/10 rounded-xl py-3 px-4"
                                    placeholder="e.g. 3-5 business days"
                                />
                            </div>
                            <div className="col-span-2 space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Features (comma separated)</label>
                                <textarea
                                    value={Array.isArray(formData.features) ? formData.features.join(', ') : formData.features}
                                    onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                                    className="w-full bg-gray-50 border-transparent focus:bg-white focus:ring-1 focus:ring-primary/10 rounded-xl py-3 px-4 min-h-[80px]"
                                    placeholder="e.g. Hand-woven, 100% Wool, Sustainable"
                                />
                            </div>
                            <div className="col-span-2 pt-4">
                                <button
                                    type="submit"
                                    disabled={imageLoadingState}
                                    className={`w-full bg-primary text-white py-4 rounded-2xl font-bold text-xs uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.01] transition-all ${imageLoadingState ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    {currentEditedId !== null ? 'Update Product' : 'Add Product'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Filters and Search */}
            <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-4 justify-between">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-gray-50 border-transparent focus:bg-white focus:ring-1 focus:ring-primary/10 rounded-xl py-2 pl-10 pr-4 text-sm"
                    />
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 border border-gray-100 rounded-xl text-xs font-bold uppercase tracking-widest text-gray-600 hover:bg-gray-50 transition-all">
                        <Filter size={16} />
                        Filters
                    </button>
                </div>
            </div>

            {/* Products Table */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50/50 border-b border-gray-100">
                                <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-gray-400">Product</th>
                                <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-gray-400">Category</th>
                                <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-gray-400">Price</th>
                                <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-gray-400">Stock</th>
                                <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-gray-400">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredProducts && filteredProducts.length > 0 ? (
                                filteredProducts.map((product) => (
                                    <tr key={product._id} className="hover:bg-gray-50/30 transition-colors group">
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-gray-100 rounded-xl overflow-hidden shadow-inner">
                                                    <img src={product.image || null} alt={product.title} className="w-full h-full object-cover" />
                                                </div>
                                                <span className="font-bold text-gray-900 line-clamp-1">{product.title}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5 text-sm text-gray-500">{product.category}</td>
                                        <td className="px-8 py-5 font-bold text-gray-900">₹{product.price}</td>
                                        <td className="px-8 py-5 text-sm font-medium text-gray-600">{product.totalStock} units</td>
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => {
                                                        setOpenCreateProductsDialog(true);
                                                        setCurrentEditedId(product._id);
                                                        setFormData(product);
                                                        setUploadedImageUrls(product.images && product.images.length > 0 ? product.images : (product.image ? [product.image] : []));
                                                    }}
                                                    className="p-2 text-gray-400 hover:text-primary transition-colors"
                                                >
                                                    <Edit size={18} strokeWidth={1.5} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(product._id)}
                                                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                                >
                                                    <Trash2 size={18} strokeWidth={1.5} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="px-8 py-10 text-center text-gray-400 italic">No products found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Products;


