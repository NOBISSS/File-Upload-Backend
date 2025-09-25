const express=require("express");
const app=express();
const ConnectDB=require("./Config/database");
const cloudinaryConnect=require("./Config/Cloudinary");
const fileUpload=require("express-fileupload");
require("dotenv").config();
//MIDDLEWARES
app.use(express());
app.use(fileUpload({
    useTempFiles:true,
    tempFileDir:"/temp/",
}));
//DB CONNECTION
ConnectDB();
//CLOUDINARY CONNECTION
cloudinaryConnect.cloudinaryConnect();

//api mount
const Upload=require("./Routes/FileUpload");
app.use("/api/v1/upload",Upload)
//ROUTER

app.listen(3000,()=>{
    console.log("SERVER IS STARTED AT PORT ",3000);
});