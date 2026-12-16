const express = require("express");
const {
  getAllProducts,
  getNewArrivals,
  getBestSellers,
  paginatedProducts,
  getProductBySlug,
  addProduct,
  updateProduct,
  deleteProduct,
  activateProduct,
  relatedProcuts
} = require("../controllers/product.controller");
const paginate = require("../middlewares/pagination.middleware");
const Product = require("../models/product.model");
const router = express.Router();
const upload = require("../middlewares/upload.middleware");
const { authanticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.get("/", getAllProducts);
router.get("/new-arrivals", getNewArrivals);
router.get("/best-sellers", getBestSellers);
router.get("/paginated", paginate(Product), paginatedProducts);
router.post(
  "/",
  authanticate,
  authorize("admin"),
  upload.single("img"),
  addProduct,
);
router.put(
  "/:id",
  authanticate,
  authorize("admin"),
  upload.single("img"),
  updateProduct,
);
router.delete("/:id", authanticate, authorize("admin"), deleteProduct);
router.post("/activate/:id", activateProduct);
router.get("/related/:slug", relatedProcuts);
router.get("/:slug", getProductBySlug);



module.exports = router;
