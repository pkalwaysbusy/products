const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const productRoutes = require("./routes/productRoutes");

const app = express();
app.use(cors()); // Middleware
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/productsDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.use("/products", productRoutes); // Routes
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
