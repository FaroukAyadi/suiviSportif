const exerciceService = require("../../services/exerciceService");

const getAllExercices = async (req, res) => {
  try {
    const exercices = await exerciceService.getAllExercices();
    res.json(exercices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getExerciceById = async (req, res) => {
  try {
    const exercice = await exerciceService.getExerciceById(req.params.id);
    if (!exercice) return res.status(404).json({ message: "Exercice introuvable" });

    res.json(exercice);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const searchExercices = async (req, res) => {
  try {
    const exercices = await exerciceService.searchExercices(req.query);
    res.json(exercices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllExercices,
  getExerciceById,
  searchExercices
};
