const express=require('express');
const path=require('path');

const app=express();

app.use(express.json());

let data='No data Yet';
//app.use(express.static(path.join(__dirname,'public')))


app.get('/index',(req,res)=>{
   res.sendFile(path.join(__dirname,'views','index.html'));

});

app.post('/data',(req,res)=>{
    data=req.body.distance;
   console.log(`recieved ${data} cm`);
   res.json(data);
});
/*app.post('/data',(req,res)=>{
   const data=req.body;
   console.log(data);
   res.json(data);
   
})*/
app.get('/info',(req,res)=>{
   res.json({Name:data})
})

app.listen(8080,()=>{
   console.log('server runing at http://localhost:8080')
})

//fake products 
let products=[
    {id:1,name:"Esp 32"},
    {id:2,name:"Arduino"}
];

exports.getProducts=(req,res)=>{
    res.json(products);
}
//add product
exports.addProducts=(req,res)=>{
    const newProduct={
        id:products.length+1,
        name:req.body.name
    };

    products.push(newProduct);

    res.json({
        message:"product added succesfully",
        product:newProduct
    });
};

const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");

// GET /products
router.get("/", userController.getProducts);

// POST /products
router.post("/", userController.addProducts);


module.exports=router;
