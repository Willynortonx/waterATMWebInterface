const express=require("express");

const db=require("../db3");

const path=require("path");

const session=require("express-session");





//***************************Functions********************************//

//Login function

exports.Login=(req,res)=>{
    console.log("BODY RECEIVED:", req.body);

    const {Email,Password}=req.body;

    const sql="SELECT * FROM users WHERE Email=? AND Password=?";

    db.query(sql,[Email,Password],(err,result)=>{
        if(err){
            
            console.log("Myql failed: ",err);
            return res.json({
                success:false,
                message:"Internal server error"
            });
        }
        if(result.length===0){
            return res.json({
                success:false,
                message:"Invalid credidentials"
            })
        }

        const user=result[0];

        //create a session
        req.session.Email=user.Email;

        console.log(req.session)

        return res.json({
            success:true,
            message:"Log in successful"
        })


       
    })

    
}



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

exports.signInpage=(req,res)=>{
    res.sendFile(path.join(__dirname,"..","views","signIn.html"));

}

//function to get dashboard

exports.getDashboard=(req,res)=>{

    res.sendFile(path.join(__dirname,"..","views","dashboard.html"));

}

//function to sighn