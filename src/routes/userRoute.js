const express = require('express');

const userRoute=express.Router()
// /auth/user

userRoute.post("/user",(req,rec)=>{

  rec.send("hallo")

})




module.exports=userRoute
