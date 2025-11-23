const express = require ("express")
const { userRegistration, userLoggedIn, userLogOut, getAllUsers, deleteUser, updateUserRoll, editUserProfile } = require("./user.controller")
const varifyToken = require("../middleware/verifyToken")
const verifyAdmin = require("../middleware/verifyAdmin")
const router = express.Router()

router.post("/register",userRegistration)


router.post("/login",userLoggedIn)


router.post("/logout",userLogOut)

// all users routes

router.get("/users",varifyToken, verifyAdmin, getAllUsers)

router.delete("/user/:id",varifyToken,verifyAdmin,deleteUser)


router.put("/user/:id",varifyToken,verifyAdmin,updateUserRoll)

router.patch("/edit-profile/:id",varifyToken,editUserProfile)





module.exports = router 