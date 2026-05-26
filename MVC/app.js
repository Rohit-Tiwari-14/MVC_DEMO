const express = require('express');
const app = express();
app.use(express.json());
const {connectDB} = require("./db");    
const empRoute = require("./router/empRoute");

connectDB();
app.use("/",empRoute);

app.listen(4000,()=>{
    console.log("Runnning....");
});    