const express = require("express");

const {
  handleImageUpload,
  addProduct,
  editProduct,
  fetchAllProducts,
  deleteProduct,
} = require("../../controllers/admin/products-controller");

const { upload } = require("../../helpers/cloudinary");
const { authMiddleware } = require("../../controllers/auth/auth-controller");

const router = express.Router();

// Apply authMiddleware to all routes and check for admin role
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

router.post("/upload-image", upload.single("my_file"), isAdmin, handleImageUpload);
router.post("/add", isAdmin, addProduct);
router.put("/edit/:id", isAdmin, editProduct);
router.delete("/delete/:id", isAdmin, deleteProduct);
router.get("/get", isAdmin, fetchAllProducts);


module.exports = router;
