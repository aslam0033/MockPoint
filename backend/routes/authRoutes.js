import express from 'express'
import registrationController from '../controllers/auth/RegistrationController.js';
import verifyOTPController from '../controllers/auth/VerifyOtpController.js';
import loginController from '../controllers/auth/LoginController.js';
import forgotPasswordController from '../controllers/auth/forgetPasswordController.js';
import verifyResetOTPController from '../controllers/auth/verifyResetOtpController.js';
import resetPasswordController from '../controllers/auth/ResetPasswordController.js';
const app = express();
const router = express.Router();

router.post("/register",registrationController);
router.post("/verify-otp",verifyOTPController);
router.post("/login",loginController);
router.post("/forget-password",forgotPasswordController)
router.post("/verify-reset-otp",verifyResetOTPController)
router.post("/reset-password",resetPasswordController)

export default router;