const { default: mongoose } = require("mongoose");

function connectDb(){
  mongoose.connect(process.env.MONGO_uri)
  .then(()=>{
    console.log("DB connect bubby ✌️");
    
  })
}

module.exports=connectDb
