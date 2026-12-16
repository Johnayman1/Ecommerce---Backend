const express = require("express");
const {
  getAllCategories,
  getCategoryBySlug,
  addCategory,
  updateCategory,
  deleteCategory,
  activateCategory,
} = require("../controllers/category.controller");
const router = express.Router();
const { authanticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.get("/", getAllCategories);
router.post("/", authanticate, authorize("admin"), addCategory);
router.put("/:id", authanticate, authorize("admin"), updateCategory);
router.delete("/:id", authanticate, authorize("admin"), deleteCategory);
router.post("/activate/:id", activateCategory);
router.get("/:slug", getCategoryBySlug);

module.exports = router;