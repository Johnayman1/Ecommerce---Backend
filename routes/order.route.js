const express = require("express");
const {
  getAllOrders,
  addOrder,
  getOrderById,
  updateOrder,
} = require("../controllers/order.controller");
const router = express.Router();
const { authanticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.get("/", authanticate, authorize("admin"), getAllOrders);
router.get("/:id", authanticate, authorize("admin"), getOrderById);
router.post("/", authanticate, authorize("user"), addOrder);
router.put("/:id", authanticate, authorize("admin"), updateOrder);

module.exports = router;
