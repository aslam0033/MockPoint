
import Aspirant from "../../../../models/Aspirant.js";

const readEducationInfo = async (req, res) => {
  try {
    if (req.user.role !== "aspirant") {
      return res.status(403).json({
        error: "Only aspirants can access education information"
      });
    }

    const aspirant = await Aspirant.findOne({
      userId: req.user.id
    }).select("educationInfo");

    if (!aspirant?.educationInfo?.highestQualification) {
      return res.status(404).json({
        error: "Education information not found"
      });
    }

    return res.status(200).json({
      educationInfo: aspirant.educationInfo
    });

  } catch (error) {
    console.error("Read Education Info Error:", error);

    return res.status(500).json({
      error: "Failed to fetch education information"
    });
  }
};

export default readEducationInfo;
