const express = require("express");
const appController = require("../controllers/app_controller");

const router = express.Router();

router.post("/register", appController);

module.exports = router;
