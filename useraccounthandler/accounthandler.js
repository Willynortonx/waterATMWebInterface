/*Creating account*/
const bcrypt=require("bcrypt");
const db=require("../db3");

exports.createAccount=async(req,res)=>{
    const {Name,Email,Password}=req.body;

    if(Name.trim()==""||Email.trim()||Password.trim()){
        return res.json({
            success:false,
            message:"Fields cant be empty"
        })
    }

    const password=await bcrypt.hash(Password,10);

    const sql=`INSERT  INTO users(name,email,password) VALUES($1,$2,$#)`

    await db.query(sql,[Name,Email,password]);

    return res.json({
        success:true,
        message:"User added successfuly"
    })

}

