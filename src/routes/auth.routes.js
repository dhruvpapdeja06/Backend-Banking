// Here contain all the routes related to authentication


const express = require("express")
const authRouter = express.Router()
const authController = require("../controllers/auth.controller")

/**
 *  /post
 * 
 *  /api/auth/register 
 */

authRouter.post('/register',authController.userRegisterController)

/**
 *  /api/auth/login
 */

authRouter.post('/login',authController.userLoginController)

module.exports = authRouter;