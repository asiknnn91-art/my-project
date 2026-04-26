require("dotenv").config();
const pool = require("../db");
const bcrypt = require("bcrypt");
const { Router } = require("express");
const jwt = require("jsonwebtoken");

class userController {
  async register(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Write email" });
    }
    const hash = await bcrypt.hash(password, 5);

    try {
      const user = await pool.query(
        "INSERT INTO users (email, password) VALUES ($1, $2)",
        [email, hash],
      );

      res.json({ message: "successes" });
    } catch (error) {
      res.status(400).json({ Message: "Error in DB" });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;

      const user = await pool.query("SELECT * FROM users WHERE email = $1", [
        email,
      ]);

      if (user.rows.length === 0) {
        return res.status(400).json({ message: "Not found email" });
      }

      const Unhash = await bcrypt.compare(password, user.rows[0].password);

      if (!Unhash) {
        return res.status(400).json({ message: "Password Not right" });
      }

      const token = jwt.sign({
        id: user.rows[0].id,
        role: user.rows[0].role
      },

        process.env.JWT_SECRET, 

        {expiresIn: "1h"}
      );

      res.json(token);
    } catch (err) {
      return res.status(400).json({ Message: "Error" });
    }
  }
}

module.exports = new userController();
