import express from 'express'
import dotenv from 'dotenv'
import connectDB from './config/db.js';
import dns from 'dns';
dns.setServers(["8.8.8.8","8.8.4.4"])
dotenv.config();

const app = express();
connectDB();
app.listen(3000,()=>{console.log("Server Started")})
