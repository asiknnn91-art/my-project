const pool = require("../db");
const { Router } = require("express");

class myProductControllers {
  async myProduct(req, res) {
    try {
      const user = req.user;

      const product = await pool.query(
        "SELECT * FROM product WHERE user_id = $1",
        [user.id],
      );

      if (product.rows.length === 0) {
        return res.status(400).json({ message: "You dont sell product" });
      }

      res.json({ Your_product: product.rows });
    } catch (error) {
      return res.status(400).json({ message: "Error" });
    }
  }

  async deleteMyProduct(req, res) {
    try {
      const { id } = req.params;
      const user = req.user;

      const showProduct = await pool.query(
        "DELETE FROM product WHERE id = $1 AND user_id = $2 RETURNING *",
        [id, user.id],
      );

      if (showProduct.rows.length === 0) {
        return res
          .status(400)
          .json({ message: "Product not found or not yours" });
      }

      res.json({ message: `Your ${showProduct.rows[0]} product delete` });
    } catch (error) {
      return res.status(400).json({ message: "Error in BD" });
    }
  }
}

module.exports = new myProductControllers();
