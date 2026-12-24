
import Aspirant from "../../../../models/Aspirant.js";

const deleteSkillsInfo = async (req, res) => {
  try {
    if (req.user.role !== "aspirant") {
      return res.status(403).json({
        error: "Only aspirants can delete skills"
      });
    }

    const { field, skill } = req.body;

    const allowedFields = [
      "technicalSkills",
      "softSkills",
      "programmingLanguages",
      "toolsAndTechnologies"
    ];

    if (!allowedFields.includes(field) ||
        typeof skill !== "string" ||
        !skill.trim()) {
      return res.status(400).json({
        error: "Please provide a valid field and skill"
      });
    }

    const aspirant = await Aspirant.findOne({
      userId: req.user.id,
      [`skillsInfo.${field}`]: skill.trim()
    });

    if (!aspirant) {
      return res.status(404).json({
        error: "Skill not found"
      });
    }

    aspirant.set(
      `skillsInfo.${field}`,
      aspirant.skillsInfo[field].filter(
        item => item !== skill.trim()
      )
    );

    await aspirant.save();

    return res.status(200).json({
      message: `${skill} removed successfully`,
      skillsInfo: aspirant.skillsInfo
    });

  } catch (error) {
    console.error("Delete Skills Info Error:", error);

    return res.status(500).json({
      error: "Failed to delete skill"
    });
  }
};

export default deleteSkillsInfo;
