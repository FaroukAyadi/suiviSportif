const seanceService = require("../../services/seanceService");

const startSeance = async (req, res) => {
  try {
    const seance = await seanceService.startSeance(req.params.id);
    res.json(seance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const pauseSeance = async (req, res) => {
  try {
    const seance = await seanceService.pauseSeance(req.params.id);
    res.json(seance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const finishSeance = async (req, res) => {
  try {
    const result = await seanceService.finishSeance(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSeanceByUser = async (req, res) => {
  try {
    const seances = await seanceService.findAllByUser(req.params.userId);
    res.json(seances);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  startSeance,
  pauseSeance,
  finishSeance,
  getSeanceByUser
};
