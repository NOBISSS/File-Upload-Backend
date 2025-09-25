const router=require("express").Router();
//const {imageUpload,videoUpload,imageReducerUpload,localFileUpload}=require("../Controller/fileUpload");
const {localFileUpload,imageUpload,videoUpload,imageSizeReducer}=require("../Controller/fileUpload1");
//API ROUTES
router.post("/localFileUpload",localFileUpload);
router.post("/imageUpload",imageUpload)
router.post("/videoUpload",videoUpload);
router.post("/imageSizeReducer",imageSizeReducer);
module.exports=router;