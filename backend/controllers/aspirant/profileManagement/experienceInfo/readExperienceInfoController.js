
import Aspirant from "../../../../models/Aspirant.js";

const readExperienceInfo = async (req, res) => {
  try {
    if (req.user.role !== "aspirant") {
      return res.status(403).json({
        error: "Only aspirants can access experience information"
      });
    }

    const aspirant = await Aspirant.findOne({
      userId: req.user.id
    }).select("experienceInfo");

    if (!aspirant?.experienceInfo?.experienceLevel) {
      return res.status(404).json({
        error: "Experience information not found"
      });
    }

    return res.status(200).json({
      experienceInfo: aspirant.experienceInfo
    });

  } catch (error) {
    console.error("Read Experience Info Error:", error);

    return res.status(500).json({
      error: "Failed to fetch experience information"
    });
  }
};

export default readExperienceInfo;
