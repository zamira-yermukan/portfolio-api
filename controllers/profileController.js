const profileModel = require("../models/profileModel");

function getAllProfiles(req, res) {
  res.json(profileModel.getAll());
}

function getProfileById(req, res, next) {
  const profile = profileModel.getById(req.params.id);

  if (!profile) {
    return next({ status: 404, message: "Profile not found." });
  }

  res.json(profile);
}

function createProfile(req, res) {
  const profile = profileModel.create(req.body);
  res.status(201).json(profile);
}

function updateProfile(req, res, next) {
  const profile = profileModel.update(req.params.id, req.body);

  if (!profile) {
    return next({ status: 404, message: "Profile not found." });
  }

  res.json(profile);
}

function deleteProfile(req, res, next) {
  const deleted = profileModel.remove(req.params.id);

  if (!deleted) {
    return next({ status: 404, message: "Profile not found." });
  }

  res.json({ message: "Profile deleted." });
}

module.exports = {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile,
};