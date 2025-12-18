const bcrypt = require("bcrypt");
const App = require("../models/app");
const jwt = require("jsonwebtoken");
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

async function user_login(req, res) {
  try {
    const { client_id, client_secret, email, password } = req.body;

    if (!client_id || !client_secret || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Validate app
    const app = await App.findOne({ where: { client_id, client_secret } });
    if (!app) {
      return res.status(401).json({ error: "Invalid app credentials" });
    }

    // Validate user
    const user = await User.findOne({ where: { email, app_id: app.id } });
    if (!user) {
      return res.status(401).json({ error: "User not found" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Generate JWT
    const token = jwt.sign(
      { user_id: user.id, email: user.email, app_id: app.id },
      process.env.JWT_SECRET,
      { expiresIn: "24h" } // token validity
    );

    res.status(200).json({
      message: "Login successful",
      token
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

module.exports = { user_signup, user_login };
