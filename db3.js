const mydb=require("mysql2");

const db=mydb.createConnection({
    user:"root",
    host:"localhost",
    password:"Halima1972",
    database:"Vending_app"
})

db.connect((err)=>{
    if(err){
        console.log("Failed to connect to database");

    }else{
        console.log("Database connected Succesfully");
    }
})

module.exports=db;
