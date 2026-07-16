const Profession = require("../models/Profession");

const getProfessions = async (req, res) => {
  try {
    const professions = await Profession.find();
    res.json(professions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createProfession = async (req, res) => {
  try {
    const profession = await Profession.create(req.body);
    res.status(201).json(profession);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProfessions,
  createProfession
};