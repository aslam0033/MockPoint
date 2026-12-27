
import Aspirant from "../../../../models/Aspirant.js";

const createPersonalInfo = async (req, res) => {
  try {
    if (req.user.role !== "aspirant") {
      return res.status(403).json({
        error: "Only aspirants can create personal information"
      });
    }

    const {
      fullName,
      profilePicture,
      phone,
      dateOfBirth,
      city,
      state,
      country,
      bio
    } = req.body;

    if (!fullName || !fullName.trim()) {
      return res.status(400).json({
        error: "Full name is required"
      });
    }

    const existingProfile = await Aspirant.findOne({
      userId: req.user.id
    });

    if (existingProfile?.personalInfo) {
      return res.status(409).json({
        error: "Personal information already exists"
      });
    }

    const personalInfo = {
      fullName,
      profilePicture,
      phone,
      dateOfBirth,
      city,
      state,
      country,
      bio
    };

    const aspirant = await Aspirant.findOneAndUpdate(
      { userId: req.user.id },
      { $set: { personalInfo } },
      {
        new: true,
        upsert: true,
        runValidators: true
      }
    );

    return res.status(201).json({
      message: "Personal information created successfully",
      personalInfo: aspirant.personalInfo
    });

  } catch (error) {
    console.error("Create Personal Info Error:", error);

    return res.status(500).json({
      error: "Failed to create personal information"
    });
  }
};

export default createPersonalInfo;
