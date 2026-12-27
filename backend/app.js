import express from 'express'
import 'dotenv/config'
import connectDB from './config/db.js';
import dns from 'dns';
import authRoutes from './routes/authRoutes.js'
import aspirantProfileRoutes from './routes/aspirantProfileRoutes.js'
import aspirantCategoryRoutes from './routes/aspirantCategoryRoutes.js'
dns.setServers(["8.8.8.8","8.8.4.4"])
const app = express();
app.use(express.json())
app.use("/auth",authRoutes)
app.use("/aspirant/profile",aspirantProfileRoutes)
app.use("/aspirant/view/categories",aspirantCategoryRoutes)
connectDB();
app.listen(3000,()=>{console.log("Server Started")})