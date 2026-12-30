/*Creating account*/
const bcrypt=require("bcrypt");
const db=require("../db3");

exports.createAccount=async(req,res)=>{

 try{
        console.log(req.body);

    const {name,email,password}=req.body;

    console.log("checkpoint 1")

    const hashedPassword=await bcrypt.hash(Password,12);

    const sql=`INSERT  INTO users(name,email,password) VALUES($1,$2,$3)`

    await db.query(sql,[name,email,hashedPassword]);

    return res.json({
        success:true,
        message:"User added successfuly"
    })
 }catch(err){
    console.log("Error: ",err);
 }

}

