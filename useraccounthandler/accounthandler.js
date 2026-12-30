/*Creating account*/
const bcrypt=require("bcrypt");
const db=require("../db3");

exports.createAccount=async(req,res)=>{

 try{
        console.log(req.body);

    const {name,email,password}=req.body;

    console.log("checkpoint 1")

    const hashedPassword=await bcrypt.hash(password,12);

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


//Login function

exports.Login=(req,res)=>{
    console.log("BODY RECEIVED:", req.body);

    const {Email,Password}=req.body;

    const sql="SELECT * FROM users WHERE Email=$1 AND Password=$2";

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

        // const user=result[0];

        // //create a session
        // req.session.Email=user.Email;

        // console.log(req.session)

        // return res.json({
        //     success:true,
        //     message:"Log in successful"
        // })
    
    })

    
}