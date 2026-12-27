import express from 'express'
import aspirantMiddleware from '../middlewares/aspirantCheck';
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