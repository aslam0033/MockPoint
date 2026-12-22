import express from 'express'
import 'dotenv/config'
import connectDB from './config/db.js';
import dns from 'dns';
import registrationController from './controllers/RegistrationController.js';
import verifyOTPController from './controllers/VerifyOtpController.js';
dns.setServers(["8.8.8.8","8.8.4.4"])

const app = express();
app.use(express.json())
connectDB();

app.post("/register",registrationController);

app.listen(3000,()=>{console.log("Server Started")})
