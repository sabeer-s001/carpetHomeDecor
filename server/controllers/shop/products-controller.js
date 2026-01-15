const Product = require("../../models/Product");

const getFilteredProducts = async (req, res) => {
    try {
        const { category = [], brand = [], sortBy = "price-low-to-high", keyword = "" } = req.query;

        let filters = {};
        if (category.length) {
            filters.category = { $in: category.split(",") };
        }
        if (brand.length) {
            filters.brand = { $in: brand.split(",") };
        }

        if (keyword) {
            filters.$or = [
                { title: { $regex: keyword, $options: "i" } },
                { description: { $regex: keyword, $options: "i" } },
                { category: { $regex: keyword, $options: "i" } },
                { brand: { $regex: keyword, $options: "i" } },
            ];
        }

        let sort = {};
        switch (sortBy) {
            case "price-low-to-high":
                sort.price = 1;
                break;
            case "price-high-to-low":
                sort.price = -1;
                break;
            case "title-atoz":
                sort.title = 1;
                break;
            case "title-ztoa":
                sort.title = -1;
                break;
            default:
                sort.price = 1;
                break;
        }

        const products = await Product.find(filters).sort(sort).lean();

        res.status(200).json({
            success: true,
            data: products,
        });
    } catch (e) {
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Some error occured",
        });
    }
};

const getProductDetails = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findById(id).lean();

        if (!product)
            return res.status(404).json({
                success: false,
                message: "Product not found!",
            });

        res.status(200).json({
            success: true,
            data: product,
        });
    } catch (e) {
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Some error occured",
        });
    }
};

module.exports = { getFilteredProducts, getProductDetails };
