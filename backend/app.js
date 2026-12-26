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
import readPersonalInfo from './controllers/aspirant/profileManagement/personalInfo/readPersonalInfoController.js'
import updatePersonalInfo from './controllers/aspirant/profileManagement/personalInfo/updatePersonalInfoController.js';
import deletePersonalInfo from './controllers/aspirant/profileManagement/personalInfo/deletePersonalInfoController.js';
//education info
import createEducationInfo from './controllers/aspirant/profileManagement/educationalInfo/createEducationInfoController.js';
import readEducationInfo from './controllers/aspirant/profileManagement/educationalInfo/readEducatioinInfoController.js'
import updateEducationInfo from './controllers/aspirant/profileManagement/educationalInfo/updateEducationInfoController.js';
import deleteEducationInfo from './controllers/aspirant/profileManagement/educationalInfo/deleteEducationInfoController.js';
//skills info
import createSkillsInfo from './controllers/aspirant/profileManagement/skillsInfo/createSkillsController.js';
import readSkillsInfo from './controllers/aspirant/profileManagement/skillsInfo/readSkillsController.js';
import updateSkillsInfo from './controllers/aspirant/profileManagement/skillsInfo/updateSkillsController.js';
import deleteSkillsInfo from './controllers/aspirant/profileManagement/skillsInfo/deleteSkillsController.js';
//experience info
import createExperienceInfo from './controllers/aspirant/profileManagement/experienceInfo/createExperienceInfoController.js'
import readExperienceInfo from './controllers/aspirant/profileManagement/experienceInfo/readExperienceInfoController.js'
import updateExperienceInfo from './controllers/aspirant/profileManagement/experienceInfo/updateExperienceController.js'
import deleteExperienceInfo from './controllers/aspirant/profileManagement/experienceInfo/deleteExperienceInfoController.js'
//links info
import createLink from './controllers/aspirant/profileManagement/links/createlinkController.js'
import readLink from './controllers/aspirant/profileManagement/links/readlinkController.js'
import updateLink from './controllers/aspirant/profileManagement/links/updatelinkController.js'
import deleteLink from './controllers/aspirant/profileManagement/links/deletelinkController.js'

import aspirantMiddleware from './middlewares/aspirantCheck.js';
dns.setServers(["8.8.8.8","8.8.4.4"])

const app = express();
app.use(express.json())
app.use("/aspirant/profile", aspirantMiddleware)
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
app.put("/aspirant/profile/personal-info",updatePersonalInfo);
app.delete("/aspirant/profile/personal-info",deletePersonalInfo);
// education Info
app.get("/aspirant/profile/education-info",readEducationInfo);
app.post("/aspirant/profile/education-info",createEducationInfo);
app.put("/aspirant/profile/education-info",updateEducationInfo);
app.delete("/aspirant/profile/education-info",deleteEducationInfo);
// skills Info
app.get("/aspirant/profile/skills-info",readSkillsInfo);
app.post("/aspirant/profile/skills-info",createSkillsInfo);
app.put("/aspirant/profile/skills-info",updateSkillsInfo);
app.delete("/aspirant/profile/skills-info",deleteSkillsInfo);
// experience Info
app.get("/aspirant/profile/experience-info",readExperienceInfo); 
app.post("/aspirant/profile/experience-info",createExperienceInfo);
app.put("/aspirant/profile/experience-info",updateExperienceInfo);
app.delete("/aspirant/profile/experience-info",deleteExperienceInfo);
// links Info
app.get("/aspirant/profile/links",createLink);
app.post("/aspirant/profile/links",readLink);
app.put("/aspirant/profile/links",updateLink);
app.delete("/aspirant/profile/links",deleteLink);

app.listen(3000,()=>{console.log("Server Started")})
