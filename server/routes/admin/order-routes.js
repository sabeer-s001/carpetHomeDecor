const express = require("express");

const {
    getAllOrdersForAdmin,
    getOrderDetailsForAdmin,
    updateOrderStatus,
} = require("../../controllers/admin/order-controller");

const { authMiddleware } = require("../../controllers/auth/auth-controller");

const router = express.Router();

router.use(authMiddleware);

// Middleware to check admin role
const isAdmin = (req, res, next) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Access denied. Admin only.",
        });
    }
    next();
};

router.get("/get", isAdmin, getAllOrdersForAdmin);
router.get("/details/:id", isAdmin, getOrderDetailsForAdmin);
router.put("/update/:id", isAdmin, updateOrderStatus);

module.exports = router;
