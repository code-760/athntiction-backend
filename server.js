require("dotenv").config()
const app = require("./src/app");
const connectDb = require("./src/config/connectDB");

connectDb()

app.listen(3000,()=>{
  console.log('welcom to server buddy');
  

})
