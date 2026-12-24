
import Aspirant from "../../../../models/Aspirant.js";

const createExperienceInfo = async (req, res) => {
  try {
    if (req.user.role !== "aspirant") {
      return res.status(403).json({
        error: "Only aspirants can create experience information"
      });
    }

    const {
      experienceLevel,
      totalExperience,
      workExperience,
      internships
    } = req.body;

    if (!["Fresher", "Experienced"].includes(experienceLevel)) {
      return res.status(400).json({
        error: "Experience level must be Fresher or Experienced"
      });
    }

    if (
      totalExperience !== undefined &&
      (typeof totalExperience !== "number" ||
        !Number.isFinite(totalExperience) ||
        totalExperience < 0)
    ) {
      return res.status(400).json({
        error: "Total experience must be a non-negative number"
      });
    }

    if (
      workExperience !== undefined &&
      (!Array.isArray(workExperience) ||
        !workExperience.every(item =>
          item &&
          typeof item === "object" &&
          !Array.isArray(item) &&
          typeof item.companyName === "string" &&
          item.companyName.trim() &&
          typeof item.jobRole === "string" &&
          item.jobRole.trim()
        ))
    ) {
      return res.status(400).json({
        error: "Work experience must contain valid company names and job roles"
      });
    }

    if (
      internships !== undefined &&
      (!Array.isArray(internships) ||
        !internships.every(item =>
          item &&
          typeof item === "object" &&
          !Array.isArray(item) &&
          typeof item.companyName === "string" &&
          item.companyName.trim() &&
          typeof item.role === "string" &&
          item.role.trim()
        ))
    ) {
      return res.status(400).json({
        error: "Internships must contain valid company names and roles"
      });
    }

    const existingAspirant = await Aspirant.findOne({
      userId: req.user.id
    });

    if (existingAspirant?.experienceInfo?.experienceLevel) {
      return res.status(409).json({
        error: "Experience information already exists"
      });
    }

    const experienceInfo = {
      experienceLevel,
      totalExperience: totalExperience ?? 0,
      workExperience: workExperience ?? [],
      internships: internships ?? []
    };

    const aspirant = await Aspirant.findOneAndUpdate(
      { userId: req.user.id },
      { $set: { experienceInfo } },
      {
        new: true,
        upsert: true,
        runValidators: true
      }
    );

    return res.status(201).json({
      message: "Experience information created successfully",
      experienceInfo: aspirant.experienceInfo
    });

  } catch (error) {
    console.error("Create Experience Info Error:", error);

    return res.status(500).json({
      error: "Failed to create experience information"
    });
  }
};

export default createExperienceInfo;
