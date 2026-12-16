const express = require("express");
const {
  getAllFaq,
  addFaq,
  updateFaq,
  deleteFaq,
  activateFaq
} = require("../controllers/faq.controller");
const router = express.Router();
const { authanticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.get("/", getAllFaq);
router.post("/", authanticate, authorize("admin"), addFaq);
router.put("/:id", authanticate, authorize("admin"), updateFaq);
router.delete("/:id", authanticate, authorize("admin"), deleteFaq);
router.post("/activate/:id", activateFaq);

module.exports = router;