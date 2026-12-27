import express from 'express'
import getAllCategories from '../controllers/aspirant/categories/getAllCategories.js';
import getCategoryById from '../controllers/aspirant/categories/getCategoryById.js';
import getTopicsByCategory from '../controllers/aspirant/categories/getTopicsByCategory.js';
import aspirantMiddleware from '../middlewares/aspirantCheck.js';
const router = express.Router();

router.use(aspirantMiddleware)
router.get("/",getAllCategories)
router.get("/:id",getCategoryById)
router.get("/:id/topics",getTopicsByCategory)

export default router;