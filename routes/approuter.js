const express = require("express");
const registerApp = require("../controllers/app_controller");

const router = express.Router();

router.post("/register", registerApp);

module.exports = router;
