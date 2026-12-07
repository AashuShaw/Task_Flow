const m=require('mongoose');
const schema=new m.Schema({title:{type:String,required:true,trim:true,maxlength:100},description:{type:String,default:'',maxlength:1000},status:{type:String,enum:['todo','in-progress','done'],default:'todo'},priority:{type:String,enum:['low','medium','high'],default:'medium'},dueDate:{type:Date,default:null},project:{type:m.Schema.Types.ObjectId,ref:'Project',required:true},owner:{type:m.Schema.Types.ObjectId,ref:'User',required:true}},{timestamps:true});
schema.index({owner:1,project:1,status:1,priority:1});
module.exports=m.model('Task',schema);
