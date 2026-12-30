const {Pool}=require("pg");
require("dotenv").config();

const pool=new Pool({
    connectionString:process.env.DATABASE_URL,
    ssl:{
        rejectUnauthorized:true
    }
})

pool.on("connect",()=>{
    console.log("Database connected");
})
pool.on("err",(err)=>{
    console.log("Error",err)
});

module.exports=pool;