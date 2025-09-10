const express = require("express");
const { user_signup } = require("../controllers/user_controller");

const router = express.Router();

router.post("/signup", user_signup);

module.exports = router;
