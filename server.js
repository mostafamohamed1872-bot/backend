require("dotenv").config();

console.log("MONGO CHECK:", process.env.MONGO_URI ? "FOUND" : "MISSING");

const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);
dns.setDefaultResultOrder("ipv4first");

const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const connectDB = require("./config/db");

const app = express();

app.use(express.json());
app.use(cors());

app.use(authRoutes);

app.get("/", (req, res) => {
  res.send("Backend is working");
});

const startServer = async () => {
  try {
    await connectDB();

    app.listen(process.env.PORT || 3000, () => {
      console.log(
        "Server running on port " + (process.env.PORT || 3000)
      );
    });

  } catch (error) {
    console.error("Startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
