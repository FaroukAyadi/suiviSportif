const analyseSeanceService = require("../../services/analyseSeanceService");
const seanceRepository = require("../../repositories/seanceRepository");

const analyserSeance = async (req, res) => {
  try {
    const seanceId = req.params.id;

    const seance = await seanceRepository.findById(seanceId);
    if (!seance) {
      return res.status(404).json({ message: "Séance introuvable" });
    }

    const utilisateurId = seance.utilisateur;
    if (!utilisateurId) {
      return res.status(400).json({ message: "Utilisateur non associé à la séance" });
    }

    const analyse = await analyseSeanceService.analyserSeance(seanceId, utilisateurId);

    res.json(analyse);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAnalyseById = async (req, res) => {
  try {
    const analyse = await analyseSeanceService.getAnalyseById(req.params.id);
    if (!analyse) return res.status(404).json({ message: "Analyse introuvable" });
    res.json(analyse);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAnalysesByUser = async (req, res) => {
  try {
    const analyses = await analyseSeanceService.getAnalysesByUser(req.params.userId);
    res.json(analyses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  analyserSeance,
  getAnalyseById,
  getAnalysesByUser,
};
