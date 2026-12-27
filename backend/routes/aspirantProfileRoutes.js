import express from 'express'
import aspirantMiddleware from '../middlewares/aspirantCheck.js';

//personal Info
import readPersonalInfo from '../controllers/aspirant/profileManagement/personalInfo/readPersonalInfoController.js'
import createPersonalInfo from '../controllers/aspirant/profileManagement/personalInfo/createPersonalInfoController.js'
import updatePersonalInfo from '../controllers/aspirant/profileManagement/personalInfo/updatePersonalInfoController.js'
import deletePersonalInfo from '../controllers/aspirant/profileManagement/personalInfo/deletePersonalInfoController.js'
//education info
import readEducationInfo from '../controllers/aspirant/profileManagement/educationalInfo/readEducationInfoController.js'
import createEducationInfo from '../controllers/aspirant/profileManagement/educationalInfo/createEducationInfoController.js'
import updateEducationInfo from '../controllers/aspirant/profileManagement/educationalInfo/updateEducationInfoController.js'
import deleteEducationInfo from '../controllers/aspirant/profileManagement/educationalInfo/deleteEducationInfoController.js'
//skills info
import readSkillsInfo from '../controllers/aspirant/profileManagement/skillsInfo/readSkillsController.js'
import createSkillsInfo from '../controllers/aspirant/profileManagement/skillsInfo/createSkillsController.js'
import updateSkillsInfo from '../controllers/aspirant/profileManagement/skillsInfo/updateSkillsController.js'
import deleteSkillsInfo from '../controllers/aspirant/profileManagement/skillsInfo/deleteSkillsController.js'
//experience info
import readExperienceInfo from '../controllers/aspirant/profileManagement/experienceInfo/readExperienceInfoController.js'
import createExperienceInfo from '../controllers/aspirant/profileManagement/experienceInfo/createExperienceInfoController.js'
import updateExperienceInfo from '../controllers/aspirant/profileManagement/experienceInfo/updateExperienceInfoController.js'
import deleteExperienceInfo from '../controllers/aspirant/profileManagement/experienceInfo/deleteExperienceInfoController.js'
//links 
import readLink from '../controllers/aspirant/profileManagement/links/readlinkController.js'
import createLink from '../controllers/aspirant/profileManagement/links/createlinkController.js'
import updateLink from '../controllers/aspirant/profileManagement/links/updatelinkController.js'
import deleteLink from '../controllers/aspirant/profileManagement/links/deletelinkController.js'
const router = express.Router();
router.use(aspirantMiddleware)
router.get("/personal-info",readPersonalInfo);
router.post("/personal-info",createPersonalInfo);
router.put("/personal-info",updatePersonalInfo);
router.delete("/personal-info",deletePersonalInfo);
// education Info
router.get("/education-info",readEducationInfo);
router.post("/education-info",createEducationInfo);
router.put("/education-info",updateEducationInfo);
router.delete("/education-info",deleteEducationInfo);
// skills Info
router.get("/skills-info",readSkillsInfo);
router.post("/skills-info",createSkillsInfo);
router.put("/skills-info",updateSkillsInfo);
router.delete("/skills-info",deleteSkillsInfo);
// experience Info
router.get("/experience-info",readExperienceInfo); 
router.post("/experience-info",createExperienceInfo);
router.put("/experience-info",updateExperienceInfo);
router.delete("/experience-info",deleteExperienceInfo);
// links Info
router.get("/links",createLink);
router.post("/links",readLink);
router.put("/links",updateLink);
router.delete("/links",deleteLink);

export default router