const express=require("express");

const userController3=require("../controllers/userControllers3");

const useraccounthandler=require("../useraccounthandler/accounthandler")

const router=express.Router();


router.post("/login",useraccounthandler.Login);

router.get("/login",userController3.loginPage);


//logindata route(post data)
router.get("/dashboard",userController3.getDashboard);


//signInpage get route
router.get("/signIn",userController3.signInpage);


//signInpage post route
router.post("/signIn",useraccounthandler.createAccount);

//get dashboard(get)
router.get("/dashboard",userController3.getDashboard);

//get webdata for the dashboard
router.get("/webdata",userController3.sendData);

//EspData
router.post("/espData",userController3.sendEspData);

module.exports=router;

