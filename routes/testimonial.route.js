const express = require("express");
const {
  getApprovedTestimonials,
  getAllTestimonials,
  addTestimonial,
  deleteTestimonial,
  toggleApproval,
} = require("../controllers/testimonial.controller");
const router = express.Router();
const { authanticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.get("/", getApprovedTestimonials);
router.get("/all", authanticate, authorize("admin"), getAllTestimonials);
router.post("/", authanticate, authorize("user"), addTestimonial);
router.put("/:id", authanticate, authorize("admin"), toggleApproval);
router.delete("/:id", authanticate, authorize("admin"), deleteTestimonial);

module.exports = router;
