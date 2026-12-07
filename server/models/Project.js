const m=require('mongoose');
const schema=new m.Schema({title:{type:String,required:true,trim:true,maxlength:100},description:{type:String,default:'',maxlength:1000},owner:{type:m.Schema.Types.ObjectId,ref:'User',required:true,index:true}},{timestamps:true});
module.exports=m.model('Project',schema);
