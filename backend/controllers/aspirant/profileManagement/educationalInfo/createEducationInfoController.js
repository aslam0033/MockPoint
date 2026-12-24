
import Aspirant from "../../../../models/Aspirant.js";

const createEducationInfo = async (req, res) => {
  try {
    if (req.user.role !== "aspirant") {
      return res.status(403).json({
        error: "Only aspirants can create education information"
      });
    }

    const {
      highestQualification,
      institution,
      course,
      specialization,
      graduationYear,
      educationStatus
    } = req.body;

    if (!highestQualification || !institution || !course || !educationStatus) {
      return res.status(400).json({
        error: "Please provide all required education fields"
      });
    }

    const existingAspirant = await Aspirant.findOne({
      userId: req.user.id
    });

    if (existingAspirant?.educationInfo?.highestQualification) {
      return res.status(409).json({
        error: "Education information already exists"
      });
    }

    const educationInfo = {
      highestQualification,
      institution,
      course,
      specialization,
      graduationYear,
      educationStatus
    };

    const aspirant = await Aspirant.findOneAndUpdate(
      { userId: req.user.id },
      {
        $set: { educationInfo },
        $setOnInsert: { userId: req.user.id }
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true
      }
    );

    return res.status(201).json({
      message: "Education information created successfully",
      educationInfo: aspirant.educationInfo
    });

  } catch (error) {
    console.error("Create Education Info Error:", error);

    return res.status(500).json({
      error: "Failed to create education information"
    });
  }
};

export default createEducationInfo;
