
import mongoose from "mongoose";

const aspirantSchema = new mongoose.Schema(
  {
    // Link to the User collection
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },

    // Personal Information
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
    },

    // Education Information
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
      type: Number
    },
    educationStatus: {
      type: String,
      enum: ["Pursuing", "Completed"],
      required: true
    },

    // Skills Information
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
    },

    // Experience Information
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
    workExperience: [
      {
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
      }
    ],
    internships: [
      {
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
      }
    ],

    // Resume and Professional Links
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
  },
  {
    timestamps: true
  }
);

const Aspirant = mongoose.model("Aspirant", aspirantSchema);

export default Aspirant;
