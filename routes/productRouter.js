const product = require("express").Router();
const myProductControllers = require("../controllers/myProductControllers");
const productController = require("../controllers/productControllers");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

product.get("/listProduct", productController.listProduct);
product.post(
  "/addProduct",
  authMiddleware,
  adminMiddleware,
  productController.addProduct,
);
product.get(
  "/myProduct",
  authMiddleware,
  adminMiddleware,
  myProductControllers.myProduct,
);
product.delete(
  "/deleteMyProduct/:id",
  authMiddleware,
  adminMiddleware,
  myProductControllers.deleteMyProduct,
);

module.exports = product;
