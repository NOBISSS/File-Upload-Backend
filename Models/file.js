const mongoose=require("mongoose");
const {Schema,Model}=require("mongoose");
const mailer=require("nodemailer");

const FileSchema=new Schema({
    name:{
        type:String,
        required:true,
    },
    imageUrl:{
        type:String,
    },
    tags:{
        type:String,
    },
    email:{
        type:String,
    }
})

FileSchema.post('save',async function(doc){
    try{
        console.log("DOC ",doc)
        //TRANPORTER  
        let transporter= mailer.createTransport({
            host:process.env.MAIL_HOST,
            auth:{
                user:process.env.MAIL_USER,
                pass:process.env.MAIL_PASS
            }
        })

        let info=transporter.sendMail({
            from:"CodeHelp",
            to:doc.email,
            subject:"New File Uploaded On Cloudinary",
            html:`<h2>AK47 ASLE HUM BHI RAKHTE HAI BROTHER</h2><p>File Uploaded </p>`
        })

        console.log(info);
    }catch(err){
        console.log(err)
        return res.status(500).json({
            success:false,
            msg:"FAILED IN MODEL"
        })
    }
})

const file=mongoose.model("FileSchema",FileSchema);
module.exports=file;
 
