const seanceExerciceService = require("../../services/seanceExerciceService");

const saveExerciceRealise = async (req, res) => {
  try {
    const updated = await seanceExerciceService.saveExerciceRealise(
      req.params.id,
      {
        charge: req.body.charge,
        repetitions: req.body.repetitions,
        tempsRepos: req.body.tempsRepos
      }
    );

    res.json(updated);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  saveExerciceRealise
};
