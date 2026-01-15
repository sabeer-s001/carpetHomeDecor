const Order = require("../../models/Order");
const User = require("../../models/User");

const getAllOrdersForAdmin = async (req, res) => {
    try {
        const orders = await Order.find({});

        if (!orders.length) {
            return res.status(404).json({
                success: false,
                message: "No orders found!",
            });
        }

        const stylesOrders = await Promise.all(orders.map(async (order) => {
            const user = await User.findById(order.userId);
            return {
                ...order._doc,
                userName: user ? user.userName : "Unknown",
            }
        }));

        res.status(200).json({
            success: true,
            data: stylesOrders,
        });
    } catch (e) {
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Some error occured!",
        });
    }
};

const getOrderDetailsForAdmin = async (req, res) => {
    try {
        const { id } = req.params;

        const order = await Order.findById(id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found!",
            });
        }

        res.status(200).json({
            success: true,
            data: order,
        });
    } catch (e) {
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Some error occured!",
        });
    }
};

const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { orderStatus } = req.body;

        const order = await Order.findById(id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found!",
            });
        }

        order.orderStatus = orderStatus;
        await order.save();

        res.status(200).json({
            success: true,
            message: "Order status updated successfully!",
        });
    } catch (e) {
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Some error occured!",
        });
    }
};

module.exports = {
    getAllOrdersForAdmin,
    getOrderDetailsForAdmin,
    updateOrderStatus,
};
