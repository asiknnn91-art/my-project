const pool = require("../db");
const { Router } = require("express");

class productControllers {
  async listProduct(req, res) {
    try {
      const listProd = await pool.query("SELECT title, description, price FROM product");
      res.json({ product: listProd.rows });
    } catch (error) {
      return res.status(400).json(error);
    }
  }

  async addProduct(req, res) {
    try {
      const { title, price, description } = req.body;

      if (!title || !price || !description) {
        return res.status(400).json({ message: "Write " });
      }

      const userId = req.user.id;

      const add = await pool.query(
        "INSERT INTO product (user_id, title, price, description) VALUES ($1, $2, $3, $4)",
        [userId, title, price, description],
      );

      res.json({ message: "Assalaymagaleykum" });
    } catch (error) {
      return res.status(400).json(error);
    }
  }
}

module.exports = new productControllers();
