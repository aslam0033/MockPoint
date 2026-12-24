
import Aspirant from "../../../../models/Aspirant.js";

const readPersonalInfo = async (req, res) => {
  try {
    if (req.user.role !== "aspirant") {
      return res.status(403).json({
        error: "Only aspirants can access personal information"
      });
    }

    const aspirant = await Aspirant.findOne({
      userId: req.user.id
    }).select("personalInfo");

    if (!aspirant || !aspirant.personalInfo) {
      return res.status(404).json({
        error: "Personal information not found"
      });
    }

    return res.status(200).json({
      personalInfo: aspirant.personalInfo
    });

  } catch (error) {
    console.error("Read Personal Info Error:", error);

    return res.status(500).json({
      error: "Failed to fetch personal information"
    });
  }
};

export default readPersonalInfo;
