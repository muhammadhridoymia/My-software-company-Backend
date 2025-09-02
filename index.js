const express = require("express");
require("dotenv").config()
const cors = require("cors");
const OrderRoute = require("./Route/OrderRoute");
const app = express();
const PORT = process.env.PORT || 1000;
const DB= require('./Database/DB');

// Middleware
app.use(cors()); // allows React (different port) to connect
app.use(express.json()); // parse JSON request body

// Use the order routes
app.use("/api", OrderRoute);

// Simple route
app.get("/", (req, res) => {
  res.send("Hello, Node.js server is running 🚀");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

// Connect to the database
DB();