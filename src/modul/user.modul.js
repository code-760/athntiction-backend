const { default: mongoose } = require("mongoose");

const userSchema = mongoose.Schema(
  {
    name:String,
    email:String,
    password:String
  }
);

const usermodele=mongoose.model("user",userSchema)

module.exports=usermodele
