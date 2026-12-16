const { getSalesReport } = require("../controllers/report.controller");
const { authanticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");
const express = require("express");
const router = express.Router();

router.get("/sales-report", authanticate, authorize("admin"), getSalesReport);

module.exports = router;
