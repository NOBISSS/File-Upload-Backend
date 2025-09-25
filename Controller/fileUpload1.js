const FileSchema=require("../Models/file");
const cloudinary=require("cloudinary").v2;
const localFileUpload= async (req,res)=>{
    try{
        //FETCH FILE : req.files.file this last .file indiactes the key name when we uploading/sharing img
        
        const file=req.files.file;
        console.log("file  ",file);

        //KIS PATH PE STORE KARNA CHAHTE HO 
        let path=__dirname+"/files/"+Date.now() +`.${file.name.split(".")[1]}`;
        console.log("PATH-> ",path);
        file.mv(path,(err)=>{
            console.log(err);
        })
        console.log("req kie body ",req.body)
        const addUser=await FileSchema.create(req.body);
        res.status(200).json({
            success:true,
            message:"FILE IS SAVED AT LOCAL SERVER"
        })
    }catch(err){
        console.log(err)
    
        res.status(500).json({
            success:true,
            message:"INTERNAL SERVER ERROR"
        })
    }
}
function isFileTypeSupported(type,supportedType){
    return supportedType.includes(type);
}

async function uploadFileToCloudinary(file,folder,quality){
    const options={folder};
    console.log(options)


    if(quality){
        options.quality=quality;
    }

    options.resource_type="auto"
    return await cloudinary.uploader.upload(file.tempFilePath,options)
}

//IMAGE UPLOAD
const imageUpload=async (req,res)=>{
    try{
        //const {name,tags,email}=req.body;
        const file=req.files.imageFile;
        console.log(file);
        const supportedType=["jpg","jpeg","png"];
        const fileType=file.name.split(".")[1].toLowerCase();
        
        if(!isFileTypeSupported(fileType,supportedType)){
            return res.status(400).json({
                success:false,
                msg:"File Format Not Supported"
            })
        }
        
        const response=await uploadFileToCloudinary(file,"Node")

        console.log(response)
        const FileData=await FileSchema.create({
            name:file.name,
            imageUrl:response.secure_url
        })
       res.status(200).json({
        success:true,
        imageUrl:response.secure_url,
        msg:"Image Uploaded Successfully"
       })
    }catch(err){
        console.log("ERROR :"+err)
        res.status(500).json({
        success:false,
        msg:"Image Failed to Upload || Something went wrong"
       })
    }
}

const videoUpload=async (req,res)=>{
    try{
          //const {name,tags,email}=req.body;
        const file=req.files.videoFile;
        console.log(file);
        const supportedType=["mp4","mov"];
        const fileType=file.name.split(".")[1].toLowerCase();
        //TASK TO ADD UPPER LIMIT 5MB
        if(!isFileTypeSupported(fileType,supportedType)){
            return res.status(400).json({
                success:false,
                msg:"File Format Not Supported"
            })
        }
        
          const response=await uploadFileToCloudinary(file,"Node")

         console.log(response)
        const FileData=await FileSchema.create({
            name:file.name,
            imageUrl:response.secure_url
        })
       res.status(200).json({
        success:true,
        imageUrl:response.secure_url,
        msg:"Video Uploaded Successfully"
       })

    }catch(err){
        console.log(err);
        res.status(500).json({
            success:false,
            msg:"INTERNAL SERVER ERROR"
        })
    }
}

const imageSizeReducer=async(req,res)=>{
    try{
  //const {name,tags,email}=req.body;
        const file=req.files.imageFile;
        console.log(file);
        const supportedType=["jpeg","jpg","png"];
        const fileType=file.name.split(".")[1].toLowerCase();
        //TASK TO ADD UPPER LIMIT 5MB
        if(!isFileTypeSupported(fileType,supportedType)){
            return res.status(400).json({
                success:false,
                msg:"File Format Not Supported"
            })
        }
        
          const response=await uploadFileToCloudinary(file,"Node",60);

         console.log(response)
        const FileData=await FileSchema.create({
            name:file.name,
            imageUrl:response.secure_url
        })
       res.status(200).json({
        success:true,
        imageUrl:response.secure_url,
        msg:"Video Uploaded Successfully"
       })

    }catch(err){
        console.log(err);
        res.status(500).json({
            success:false,
            msg:"INTERNAL SERVER ERROR"
        })
    }
}



module.exports={
    localFileUpload,
    isFileTypeSupported,
    uploadFileToCloudinary,
    imageUpload,
    videoUpload,
    imageSizeReducer
};