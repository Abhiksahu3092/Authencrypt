const express = require("express");
const dotenv = require("dotenv");
const appRoutes = require("./routes/approuter");
const userRoutes = require("./routes/userrouter");

dotenv.config();

const sequelize = require("./config/db");
require("./models/app");
require("./models/user");

const app = express();

app.use(express.json());

// Routes
app.use("/api/apps", appRoutes);
app.use("/api/users", userRoutes);


// Sync DB and start server
sequelize.sync({ alter: true })
  .then(() => {
    console.log("✅ Models synced with DB");

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error("❌ Error syncing DB:", err);
  });
