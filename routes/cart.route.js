const express = require("express");
const router = express.Router();

const {
  acceptPriceChange,
  addToCart,
  getCart,
  removeFromCart,
  syncGuestCart,
  updateQuantity,
} = require("../controllers/cart.controller");
const { authanticate } = require("../middlewares/auth.middleware");

router.get("/", authanticate, getCart);
router.post("/add", authanticate, addToCart);
router.post("/sync", authanticate, syncGuestCart);
router.patch("/quantity/:productId", authanticate, updateQuantity);
router.patch("/price/:productId", authanticate, acceptPriceChange);
router.delete("/:productId", authanticate, removeFromCart);

module.exports = router;
