const express = require("express");
const authController = require("../controller/auth_controller")
const authMiddleware = require("../middleware/auth_middleware")

const authRouter = express.Router()

authRouter.post("/register", authController.registerUser);
authRouter.post("/login", authController.loginUser);
authRouter.get("/logout", authController.logoutUser);
authRouter.get("/userInfo", authMiddleware, authController.userInfo);


module.exports = authRouter