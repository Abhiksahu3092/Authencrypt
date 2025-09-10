const bcrypt = require("bcrypt");
const App = require("../models/app");
const User = require("../models/user");

async function user_signup(req, res) {
  try {
    const { client_id, client_secret, username, email, password } = req.body;

    if (!client_id || !client_secret || !username || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Validate app credentials
    const app = await App.findOne({ where: { client_id, client_secret } });
    if (!app) {
      return res.status(401).json({ error: "Invalid app credentials" });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ where: { email, app_id: app.id } });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists for this app" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      app_id: app.id
    });

    res.status(201).json({
      message: "User registered successfully",
      user_id: user.id,
      email: user.email
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

module.exports = { user_signup };
