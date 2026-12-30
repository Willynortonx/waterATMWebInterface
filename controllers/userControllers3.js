const express=require("express");

const db=require("../db3");

const path=require("path");

const session=require("express-session");





//***************************Functions********************************//




/*userprofile
exports.profile=(req,res)=>{
    if(!req.session.userId){
        return res.json({
            success:false,
            message:"please login"
        });
    res.json({
        sucess:true,
        message:"Welcome"+user.Email
    });
  }
}*/

//function to get the loginpage
exports.loginPage=(req,res)=>{
    res.sendFile(path.join(__dirname,"..","views","login.html"));

}

//function to get the signinpage
exports.signInpage=(req,res)=>{
    res.sendFile(path.join(__dirname,"..","views","signIn.html"));

}

//function to get dashboard

exports.getDashboard=(req,res)=>{

    res.sendFile(path.join(__dirname,"..","views","dashboard.html"));

}

//function to sighn