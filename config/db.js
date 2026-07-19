const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);
dns.setDefaultResultOrder("ipv4first");

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log(
      "MONGO_URI CHECK:",
      process.env.MONGO_URI ? "FOUND" : "MISSING"
    );

    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not defined");
    }

    console.log("URI length:", process.env.MONGO_URI.length);

    await mongoose.connect(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 10000,
});

    console.log("Database connected successfully!");

  } catch (error) {
    console.log("Database connection error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
