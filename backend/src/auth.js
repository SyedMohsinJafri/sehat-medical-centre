import jwt from 'jsonwebtoken';
import {User} from './models.js';
export const protect=async(req,res,next)=>{try{const token=req.cookies?.token||req.headers.authorization?.replace(/^Bearer\s+/,'');if(!token)return res.status(401).json({message:'Please sign in to continue.'});const data=jwt.verify(token,process.env.JWT_SECRET||'development-only-secret-change-me');const user=await User.findById(data.id);if(!user||!user.isActive)return res.status(401).json({message:'Account is unavailable.'});req.user=user;next();}catch{res.status(401).json({message:'Your session has expired. Please sign in again.'});}};
export const allow=(...roles)=>(req,res,next)=>roles.includes(req.user.role)?next():res.status(403).json({message:'You do not have permission to do that.'});
