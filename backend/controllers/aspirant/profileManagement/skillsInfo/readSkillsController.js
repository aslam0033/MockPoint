
import Aspirant from "../../../../models/Aspirant.js";

const readSkillsInfo = async (req, res) => {
  try {
    if (req.user.role !== "aspirant") {
      return res.status(403).json({
        error: "Only aspirants can access skills information"
      });
    }

    const aspirant = await Aspirant.findOne({
      userId: req.user.id
    }).select("skillsInfo");

    if (!aspirant || !aspirant.skillsInfo) {
      return res.status(404).json({
        error: "Skills information not found"
      });
    }

    return res.status(200).json({
      skillsInfo: aspirant.skillsInfo
    });

  } catch (error) {
    console.error("Read Skills Info Error:", error);

    return res.status(500).json({
      error: "Failed to fetch skills information"
    });
  }
};

export default readSkillsInfo;
