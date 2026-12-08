import nodemailer from 'nodemailer';
import {Notification,User} from './models.js';
let transporter;
function getTransport(){if(!process.env.EMAIL_USER||!process.env.EMAIL_PASS)return null;if(!transporter)transporter=nodemailer.createTransport({service:process.env.EMAIL_SERVICE||'gmail',auth:{user:process.env.EMAIL_USER,pass:process.env.EMAIL_PASS}});return transporter;}
export async function sendEmail(to,subject,text){const transport=getTransport();if(!transport)return false;try{await transport.sendMail({from:process.env.EMAIL_FROM||process.env.EMAIL_USER,to,subject,text});return true;}catch{return false;}}
export async function notify(recipient,appointment,type,title,message){await Notification.create({recipient,appointment,type,title,message});const user=await User.findById(recipient).select('email name');if(!user?.email)return {inApp:true,email:'no-address'};const sent=await sendEmail(user.email,title,`Hello ${user.name},\n\n${message}\n\nSehat Medical Centre`);return {inApp:true,email:sent?'sent':process.env.EMAIL_USER?'failed':'not-configured'};}
