function validateProfile(req, res, next) {
  const { name, email, professionalTitle, biography, skills } = req.body || {};

  const requiredFields = {
    name,
    email,
    professionalTitle,
    biography,
  };

  const missingFields = Object.entries(requiredFields)
    .filter(([, value]) => typeof value !== "string" || value.trim() === "")
    .map(([field]) => field);

  if (missingFields.length > 0) {
    return res.status(400).json({
      error: "Required fields are missing or invalid.",
      fields: missingFields,
    });
  }

  if (skills !== undefined && !Array.isArray(skills)) {
    return res.status(400).json({
      error: "Skills must be an array.",
    });
  }

  next();
}

module.exports = validateProfile;