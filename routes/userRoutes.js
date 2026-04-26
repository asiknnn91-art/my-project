const router = require("express").Router();

const userController = require("../controllers/userControllers");
const addNewAdmin = require("../controllers/addNewAdmin")
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

router.post("/register", userController.register);
router.post("/login", userController.login);
router.put("/addNewAdmin/:id", authMiddleware, adminMiddleware, addNewAdmin.addNewAdmin)

module.exports = router;
