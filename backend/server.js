import 'dotenv/config';
import 'express-async-errors';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import routes from './src/routes.js';
import {User,Department,DoctorProfile,Appointment,SlotReservation,ResetToken} from './src/models.js';

const app=express();
if(process.env.NODE_ENV==='production'&&!process.env.JWT_SECRET)throw new Error('JWT_SECRET must be configured in production.');
app.disable('x-powered-by');
app.use(helmet());
app.use(cors({origin:process.env.CLIENT_URL||'http://localhost:5173',credentials:true}));
app.use(express.json({limit:'1mb'}));
app.use(cookieParser());
app.use('/api', (req,res,next)=>{const origin=req.get('origin');if(origin&&!['GET','HEAD','OPTIONS'].includes(req.method)&&origin!==(process.env.CLIENT_URL||'http://localhost:5173'))return res.status(403).json({message:'Request origin is not allowed.'});next();});
app.use('/api/auth',rateLimit({windowMs:15*60*1000,limit:30,standardHeaders:true,legacyHeaders:false}));
app.use('/api/contact',rateLimit({windowMs:60*60*1000,limit:8,standardHeaders:true,legacyHeaders:false}));
app.get('/api/health',(_req,res)=>res.json({status:'ok',service:'Sehat Hospital API'}));
app.use('/api',routes);
app.use((err,_req,res,_next)=>{const status=err.name==='ZodError'?400:err.code===11000?409:err.name==='CastError'?400:(err.status||500);if(status===500)console.error('Request failed');res.status(status).json({message:status===400?'Please check the submitted information.':status===409?'That record already exists.':status<500?err.message:'Something went wrong. Please try again.'});});
const port=process.env.PORT||5000;
mongoose.connect(process.env.MONGODB_URI||'mongodb://127.0.0.1:27017/hospital_management')
 .then(async()=>{await Promise.all([User.init(),Department.init(),DoctorProfile.init(),Appointment.init(),SlotReservation.init(),ResetToken.init()]);app.listen(port,()=>console.log(`API listening on ${port}`));})
 .catch(e=>{console.error('MongoDB connection failed:',e.message);process.exit(1);});
