const express=require("express");

const userController3=require("../controllers/userControllers3");

const router=express.Router();


//logindata route(post data)
router.post("/login",userController3.Login);

//loginpage route(dashboard)
router.get("/login",userController3.getLoginpage);

//get dashboard(get)
router.get("/dashboard",userController3.getDashboard);

module.exports=router;

