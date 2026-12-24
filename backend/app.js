import express from 'express'
import 'dotenv/config'
import connectDB from './config/db.js';
import dns from 'dns';
import registrationController from './controllers/auth/RegistrationController.js';
import verifyOTPController from './controllers/auth/VerifyOtpController.js';
import loginController from './controllers/auth/LoginController.js';
import forgotPasswordController from './controllers/auth/forgetPasswordController.js';
import verifyResetOTPController from './controllers/auth/verifyResetOtpController.js';
import resetPasswordController from './controllers/auth/ResetPasswordController.js';
// personal Info
import createPersonalInfo from './controllers/aspirant/profileManagement/personalInfo/createPersonalInfoController.js';
import readPersonalInfo from './controllers/aspirant/profileManagement/personalInfo/readPersonalInfoController.js';
import updatePersonalInfo from './controllers/aspirant/profileManagement/personalInfo/updatePersonalInfoController.js';
import deletePersonalInfo from './controllers/aspirant/profileManagement/personalInfo/deletePersonalInfoController.js';
dns.setServers(["8.8.8.8","8.8.4.4"])

const app = express();
app.use(express.json())
connectDB();

//Authentication
app.post("/register",registrationController);
app.post("/verify-otp",verifyOTPController);
app.post("/login",loginController);
app.post("/forget-password",forgotPasswordController)
app.post("/verify-reset-otp",verifyResetOTPController)
app.post("/reset-password",resetPasswordController)

// Aspirant profile
// personal Info
app.get("/aspirant/profile/personal-info",readPersonalInfo);
app.post("/aspirant/profile/personal-info",createPersonalInfo);
app.get("/aspirant/profile/personal-info",updatePersonalInfo);
app.get("/aspirant/profile/personal-info",deletePersonalInfo);

app.listen(3000,()=>{console.log("Server Started")})
