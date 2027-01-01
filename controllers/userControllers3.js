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
exports.sendEspData=async(req,res)=>{
    const esp32Data=req.body.data;

    console.log(esp32Data);
    
}

//function to get the swebdata
exports.sendData=async(req,res)=>{
   try{

    const sql=`WITH data AS(
        SELECT 

        COALESCE (SUM(money),0)  AS totalMoney,
        COALESCE(SUM(litre),0) AS totalLitres

        FROM transactions

   )
        SELECT * FROM data`
    
        const result=await db.query(sql);

        const data=result.rows[0];

        console.log("checkpoint1",data)

        if(data){
            return res.json({
                success:true,
                data:data
            })
        }
   }catch(err){
    console.log(err);
   }

}