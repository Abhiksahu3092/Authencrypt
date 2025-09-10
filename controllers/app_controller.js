const App = require("../models/app");
const { randomBytes } = require("crypto");

// Controller function
async function registerApp(req, res) {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ error: "App name is required" });
    }

    const app = await App.create({
      name,
      client_secret: randomBytes(32).toString("hex")
    });


    res.status(201).json({
      message: "App registered successfully",
      client_id: app.client_id,
      client_secret: app.client_secret
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
}

// Export separately
module.exports=registerApp;