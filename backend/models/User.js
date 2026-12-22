
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        required: true,
        enum: ["aspirant", "supervisor", "freelancer"]
    },

    isVerified: {
        type: Boolean,
        default: false
    },

    otpHash: {
        type: String
    },

    otpExpiresAt: {
        type: Date
    }

}, { timestamps: true });

const User = mongoose.model("User", userSchema);

export default User;
