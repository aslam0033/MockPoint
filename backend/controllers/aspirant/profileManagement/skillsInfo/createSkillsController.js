
import Aspirant from "../../../../models/Aspirant.js";

const createSkillsInfo = async (req, res) => {
  try {
    if (req.user.role !== "aspirant") {
      return res.status(403).json({
        error: "Only aspirants can create skills information"
      });
    }

    const {
      technicalSkills,
      softSkills,
      programmingLanguages,
      toolsAndTechnologies
    } = req.body;

    const fields = {
      technicalSkills,
      softSkills,
      programmingLanguages,
      toolsAndTechnologies
    };

    // Validate provided fields
    for (const [field, value] of Object.entries(fields)) {
      if (value !== undefined &&
          (!Array.isArray(value) ||
           !value.every(item => typeof item === "string" && item.trim()))) {
        return res.status(400).json({
          error: `${field} must be an array of non-empty strings`
        });
      }
    }

    const existingAspirant = await Aspirant.findOne({
      userId: req.user.id
    });

    if (existingAspirant?.skillsInfo) {
      return res.status(409).json({
        error: "Skills information already exists"
      });
    }

    const skillsInfo = {};

    for (const [field, value] of Object.entries(fields)) {
      if (value !== undefined) {
        skillsInfo[field] = value.map(item => item.trim());
      }
    }

    if (Object.keys(skillsInfo).length === 0) {
      return res.status(400).json({
        error: "Please provide at least one skills field"
      });
    }

    const aspirant = await Aspirant.findOneAndUpdate(
      { userId: req.user.id },
      { $set: { skillsInfo } },
      {
        new: true,
        upsert: true,
        runValidators: true
      }
    );

    return res.status(201).json({
      message: "Skills information created successfully",
      skillsInfo: aspirant.skillsInfo
    });

  } catch (error) {
    console.error("Create Skills Info Error:", error);

    return res.status(500).json({
      error: "Failed to create skills information"
    });
  }
};

export default createSkillsInfo;
