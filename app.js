// app.js
const express = require("express");
require("dotenv").config();
require("./config/firebase"); // Firebase initialized here only

// Import routes
const productRoutes = require("./routes/productRoutes");
const clientRoutes = require("./routes/clientRoutes");
const invoiceRoutes = require("./routes/invoiceRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

const app = express();
app.use(express.json());

// ✅ Base test route
app.get("/", (req, res) => {
  res.send("🔥 Backend API is running 🚀");
});

// ✅ API routes
app.use("/api/products", productRoutes);
app.use("/api/clients", clientRoutes);
app.use("/api/invoices", invoiceRoutes);
app.use("/api/dashboard", dashboardRoutes); 
// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`✅ Server running on http://localhost:${PORT}`)
);
