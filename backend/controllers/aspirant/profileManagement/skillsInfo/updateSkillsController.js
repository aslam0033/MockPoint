
import Aspirant from "../../../../models/Aspirant.js";

const updateSkillsInfo = async (req, res) => {
  try {
    if (req.user.role !== "aspirant") {
      return res.status(403).json({
        error: "Only aspirants can update skills information"
      });
    }

    const allowedFields = [
      "technicalSkills",
      "softSkills",
      "programmingLanguages",
      "toolsAndTechnologies"
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        const value = req.body[field];

        if (
          !Array.isArray(value) ||
          !value.every(item => typeof item === "string" && item.trim())
        ) {
          return res.status(400).json({
            error: `${field} must be an array of non-empty strings`
          });
        }

        updates[`skillsInfo.${field}`] =
          value.map(item => item.trim());
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        error: "No valid skills fields provided"
      });
    }

    const aspirant = await Aspirant.findOneAndUpdate(
      {
        userId: req.user.id,
        skillsInfo: { $exists: true }
      },
      { $set: updates },
      {
        new: true,
        runValidators: true
      }
    );

    if (!aspirant) {
      return res.status(404).json({
        error: "Skills information not found"
      });
    }

    return res.status(200).json({
      message: "Skills information updated successfully",
      skillsInfo: aspirant.skillsInfo
    });

  } catch (error) {
    console.error("Update Skills Info Error:", error);

    return res.status(500).json({
      error: "Failed to update skills information"
    });
  }
};

export default updateSkillsInfo;
