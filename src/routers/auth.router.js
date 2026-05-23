const express = require("express")
const authcontroller = require("../controller/user.controller")
const router = express.Router()


router.post("/register", authcontroller.registerUser)
router.post("/login", authcontroller.loginUser)
router.post("/logout", authcontroller.logout)


module.exports = router