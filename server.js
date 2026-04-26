require("dotenv").config();
const express = require("express");
const app = express();

const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRouter")

app.use(express.json());

app.use("/api/user", userRoutes);
app.use("/api/product", productRoutes);

app.listen(3000, () => {
  console.log("Server Run");
});
