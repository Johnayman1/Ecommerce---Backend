const {
  getAllUsers,
  createUser,
  updateUser,
  deleteUser,
  addAddress,
  deleteAddress,
  setDefaultAddress,
} = require("../controllers/user.controller");
const express = require("express");
const router = express.Router();
const { authanticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.get("/", authanticate, authorize("admin"), getAllUsers);
router.post("/create-user", authanticate, authorize("admin"), createUser("admin"));
router.put("/:id", authanticate, updateUser);
router.post("/add-address", authanticate, addAddress);
router.delete("/delete-address/:id", authanticate, deleteAddress);
router.put("/default-address/:id", authanticate, setDefaultAddress);

module.exports = router;