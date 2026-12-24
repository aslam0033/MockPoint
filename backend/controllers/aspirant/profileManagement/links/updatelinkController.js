
import Aspirant from "../../../../models/Aspirant.js";

const updateLink = async (req, res) => {
  try {
    if (req.user.role !== "aspirant") {
      return res.status(403).json({
        error: "Only aspirants can update resume and links"
      });
    }

    const allowedFields = [
      "resumeUrl",
      "linkedinUrl",
      "githubUrl",
      "portfolioUrl"
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        const value = req.body[field];

        if (typeof value !== "string") {
          return res.status(400).json({
            error: `${field} must be a string`
          });
        }

        const trimmedValue = value.trim();

        if (trimmedValue) {
          try {
            const url = new URL(trimmedValue);

            if (!["http:", "https:"].includes(url.protocol)) {
              throw new Error("Invalid protocol");
            }
          } catch {
            return res.status(400).json({
              error: `Please provide a valid URL for ${field}`
            });
          }
        }

        updates[`resumeAndLinks.${field}`] = trimmedValue;
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        error: "No valid fields provided for update"
      });
    }

    const aspirant = await Aspirant.findOneAndUpdate(
      {
        userId: req.user.id,
        "resumeAndLinks": { $exists: true }
      },
      { $set: updates },
      {
        new: true,
        runValidators: true
      }
    );

    if (!aspirant) {
      return res.status(404).json({
        error: "Resume and links information not found"
      });
    }

    return res.status(200).json({
      message: "Resume and links updated successfully",
      resumeAndLinks: aspirant.resumeAndLinks
    });

  } catch (error) {
    console.error("Update Resume And Links Error:", error);

    return res.status(500).json({
      error: "Failed to update resume and links"
    });
  }
};

export default updateLink;
