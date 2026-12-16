const { createBackup , restoreDatabase} = require("../controllers/database.controller");
const { authanticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");
const express = require("express");
const router = express.Router();

router.post("/create-backup", authanticate, authorize("admin"), createBackup);
router.put("/restore", authanticate, authorize("admin"), restoreDatabase);

module.exports = router