const express = require("express");
const {
  getAllTerms,
  addTerm,
  updateTerm,
  deleteTerm,
  activateTerm,
} = require("../controllers/terms-conditions.controller");
const router = express.Router();
const { authanticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.get("/", getAllTerms);
router.post("/", authanticate, authorize("admin"), addTerm);
router.put("/:id", authanticate, authorize("admin"), updateTerm);
router.delete("/:id", authanticate, authorize("admin"), deleteTerm);
router.post("/activate/:id", activateTerm);

module.exports = router;
