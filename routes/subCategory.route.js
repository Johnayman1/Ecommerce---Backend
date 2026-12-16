const express = require("express");
const {
  getAllSubCategories,
  getSubCategoryBySlug,
  addSubCategory,
  updateSubCategory,
  activateSubCategory,
  deleteSubCategory
} = require("../controllers/subCategory.controller");
const router = express.Router();
const { authanticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.get("/", getAllSubCategories);
router.post("/", authanticate, authorize("admin"), addSubCategory);
router.put("/:id", authanticate, authorize("admin"), updateSubCategory);
router.delete("/:id", authanticate, authorize("admin"), deleteSubCategory);
router.post("/activate/:id", activateSubCategory);
router.get("/:slug", getSubCategoryBySlug);

module.exports = router;