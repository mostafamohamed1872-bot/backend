require("dotenv").config();
console.log("MONGO CHECK:", process.env.MONGO_URI ? "FOUND" : "MISSING");

const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);
dns.setDefaultResultOrder("ipv4first");

const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(express.json());
app.use(cors());

app.use(authRoutes);

const connectDB = require("./config/db");

connectDB();

app.get("/", (req, res) => {
  res.send("Backend is working");
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server running on port " + (process.env.PORT || 3000));
});
