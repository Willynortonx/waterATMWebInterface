const express=require("express");


const PORT = process.env.PORT || 8080;

const cors=require("cors");

const path=require("path");

const router=require("./routes/userRoutes3");

const session=require("express-session");

const db=require("./db3");


const app=express();


app.use(express.json());

app.use(session({
    secret:"my-secret key",
    resave:false,
    saveUninitialized:false,
    cookie:{
        httpOnly:true,
        secure:false,
        sameSite:"lax"
    }
}));
app.use(cors());

app.use("/",router);

app.use(express.static(path.join(__dirname,"views")));




db.connect();


app.listen(/*port channged from 8080*/PORT,()=>{
    console.log(`app Running on PORT ${PORT}`);
});

