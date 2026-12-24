
import Aspirant from "../../../../models/Aspirant.js";

const allowedFields = [
  "resumeUrl",
  "linkedinUrl",
  "githubUrl",
  "portfolioUrl"
];

const createLink = async (req, res) => {
  try {
    if (req.user.role !== "aspirant") {
      return res.status(403).json({
        error: "Only aspirants can create resume and links"
      });
    }

    const resumeAndLinks = {};

    for (const field of allowedFields) {
      const value = req.body[field];

      if (value !== undefined) {
        if (typeof value !== "string") {
          return res.status(400).json({
            error: `${field} must be a string`
          });
        }

        resumeAndLinks[field] = value.trim();
      }
    }

    if (Object.keys(resumeAndLinks).length === 0) {
      return res.status(400).json({
        error: "Please provide at least one field"
      });
    }

    const hasInvalidUrl = Object.values(resumeAndLinks).some(value => {
      if (!value) return false;

      try {
        const url = new URL(value);
        return !["http:", "https:"].includes(url.protocol);
      } catch {
        return true;
      }
    });

    if (hasInvalidUrl) {
      return res.status(400).json({
        error: "Please provide valid HTTP or HTTPS URLs"
      });
    }

    const existingAspirant = await Aspirant.findOne({
      userId: req.user.id
    });

    if (
      existingAspirant &&
      allowedFields.some(field => existingAspirant.resumeAndLinks?.[field])
    ) {
      return res.status(409).json({
        error: "Resume and links information already exists"
      });
    }

    const aspirant = await Aspirant.findOneAndUpdate(
      { userId: req.user.id },
      { $set: { resumeAndLinks } },
      {
        new: true,
        upsert: true,
        runValidators: true
      }
    );

    return res.status(201).json({
      message: "Resume and links created successfully",
      resumeAndLinks: aspirant.resumeAndLinks
    });

  } catch (error) {
    console.error("Create Resume And Links Error:", error);

    return res.status(500).json({
      error: "Failed to create resume and links"
    });
  }
};

export default createLink;
