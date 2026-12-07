const User=require('../models/User');const wrap=require('../utils/asyncHandler');const token=require('../utils/generateToken');
const profile=u=>({_id:u._id,name:u.name,email:u.email,role:u.role});
exports.register=wrap(async(req,res)=>{const {name,email,password}=req.body;if(await User.exists({email}))return res.status(400).json({message:'Email already registered'});const u=await User.create({name,email,password});res.status(201).json({user:profile(u),token:token(u._id)});});
exports.login=wrap(async(req,res)=>{const u=await User.findOne({email:req.body.email}).select('+password');if(!u||!await u.matchPassword(req.body.password))return res.status(401).json({message:'Invalid email or password'});res.json({user:profile(u),token:token(u._id)});});
exports.me=(req,res)=>res.json({user:profile(req.user)});
