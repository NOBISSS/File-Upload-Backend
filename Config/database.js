const mongoose=require("mongoose");
require("dotenv").config();

function ConnectDB(){
    mongoose.connect("mongodb://localhost:27017/FileUpload",{}).then(()=>console.log("DB CONNECTED SUCCESSFULLY")).catch((err)=>{console.log("DB FAILED TO CONNECT"+err); process.exit(1);});
}
module.exports=ConnectDB;

