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

exports.Login=async(req,res)=>{
    console.log("BODY RECEIVED:", req.body);
    const {email,password}=req.body;

    try{
        const sql=`SELECT * FROM users WHERE Email=$1`;

        const result=await db.query(sql,[email]);

        const user=result.rows[0];

        const match=bcrypt.compare(password,user.password);

        console.log(user);
        console.log(Object.keys(user));

        console.log("debugging point1: ", user.password);

        if(!match){
            return res.json({
                success:false,
                message:"Invalid email or password"
            })
        }

        return res.json({
            success:true,
            message:"Welcome user"
        })

         // const user=result[0];

        // //create a session
        // req.session.Email=user.Email;

        // console.log(req.session)

        // return res.json({
        //     success:true,
        //     message:"Log in successful"
        // })


    }catch(err){
        console.log("error occured: ",err);
    }
    
    

    
}