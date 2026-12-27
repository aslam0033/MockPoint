
import mongoose from "mongoose";

// 1. Personal Information Schema
const personalInfoSchema = new mongoose.Schema({

    fullName: {
        type: String,
        required: true,
        trim: true
    },

    profilePicture: {
        type: String,
        default: ""
    },

    phone: {
        type: String,
        trim: true,
        default: ""
    },

    dateOfBirth: {
        type: Date
    },

    city: {
        type: String,
        trim: true,
        default: ""
    },

    state: {
        type: String,
        trim: true,
        default: ""
    },

    country: {
        type: String,
        trim: true,
        default: "India"
    },

    bio: {
        type: String,
        trim: true,
        default: ""
    }

}, { _id: false });


// 2. Education Information Schema
const educationInfoSchema = new mongoose.Schema({

    highestQualification: {
        type: String,
        required: true,
        trim: true
    },

    institution: {
        type: String,
        required: true,
        trim: true
    },

    course: {
        type: String,
        required: true,
        trim: true
    },

    specialization: {
        type: String,
        trim: true,
        default: ""
    },

    graduationYear: {
        type: Number,
        min: 1950
    },

    educationStatus: {
        type: String,
        enum: ["Pursuing", "Completed"],
        required: true
    }

}, { _id: false });


// 3. Skills Information Schema
const skillsInfoSchema = new mongoose.Schema({

    technicalSkills: {
        type: [String],
        default: []
    },

    softSkills: {
        type: [String],
        default: []
    },

    programmingLanguages: {
        type: [String],
        default: []
    },

    toolsAndTechnologies: {
        type: [String],
        default: []
    }

}, { _id: false });


// 4. Experience Information Schema
const experienceInfoSchema = new mongoose.Schema({

    experienceLevel: {
        type: String,
        enum: ["Fresher", "Experienced"],
        required: true
    },

    totalExperience: {
        type: Number,
        default: 0,
        min: 0
    },

    workExperience: [{
        companyName: {
            type: String,
            trim: true
        },

        jobRole: {
            type: String,
            trim: true
        },

        duration: {
            type: String,
            trim: true
        },

        description: {
            type: String,
            trim: true
        }
    }],

    internships: [{
        companyName: {
            type: String,
            trim: true
        },

        role: {
            type: String,
            trim: true
        },

        duration: {
            type: String,
            trim: true
        },

        description: {
            type: String,
            trim: true
        }
    }]

}, { _id: true });


// 5. Resume and Professional Links Schema
const resumeAndLinksSchema = new mongoose.Schema({

    resumeUrl: {
        type: String,
        default: ""
    },

    linkedinUrl: {
        type: String,
        default: ""
    },

    githubUrl: {
        type: String,
        default: ""
    },

    portfolioUrl: {
        type: String,
        default: ""
    }

}, { _id: false });


// Main Aspirant Schema
const aspirantSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true
    },

    personalInfo: {
        type: personalInfoSchema,
        default: undefined
    },

    educationInfo: {
        type: educationInfoSchema,
        default: undefined
    },

    skillsInfo: {
        type: skillsInfoSchema,
        default: undefined
    },

    experienceInfo: {
        type: experienceInfoSchema,
        default: undefined
    },

    resumeAndLinks: {
        type: resumeAndLinksSchema,
        default: undefined
    }

}, { timestamps: true });


const Aspirant = mongoose.model("Aspirant", aspirantSchema);

export default Aspirant;
