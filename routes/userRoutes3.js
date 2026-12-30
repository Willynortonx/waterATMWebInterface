const express=require("express");

const userController3=require("../controllers/userControllers3");

const useraccounthandler=require("../useraccounthandler/accounthandler")

const router=express.Router();


//logindata route(post data)
router.post("/login",userController3.Login);

//signInpage get route
router.get("/signIn",userController3.signInpage);


//signInpage post route
router.post("/signIn",useraccounthandler.createAccount);

//get dashboard(get)
router.get("/dashboard",userController3.getDashboard);

module.exports=router;

