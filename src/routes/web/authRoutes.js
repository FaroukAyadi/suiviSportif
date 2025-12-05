const express = require("express");
const router = express.Router();
const authController = require("../../controllers/web/authController");
const { validateLogin, handleValidationErrors } = require("../../middlewares/validationMiddleware");

router.get("/login", authController.renderLogin);

router.post("/login",validateLogin,handleValidationErrors,authController.adminLogin);

router.get("/logout", authController.adminLogout);

module.exports = router;
