const InformationsPersonnelles = require("../../models/InformationsPersonnellesModel");
const infoService = require("../../services/informationsPersonnellesService");

const createInformations = async (req, res) => {
  try {
    const userId = req.body.userId;
    const info = new InformationsPersonnelles({
      poids: req.body.poids,
      taille: req.body.taille,
      age: req.body.age,
      sexe: req.body.sexe,
      objectif: req.body.objectif,
      niveau: req.body.niveau
    });

    const saved = await infoService.createInformations(info, userId);

    res.json(saved);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



const getInformations = async (req, res) => {
  try {
    const info = await infoService.getInformations(req.params.id);
    if (!info) return res.status(404).json({ message: "Informations introuvables" });

    res.json(info);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const updateInformations = async (req, res) => {
  try {
    const info = new InformationsPersonnelles({
      _id: req.params.id,
      poids: req.body.poids,
      taille: req.body.taille,
      age: req.body.age,
      sexe: req.body.sexe,
      objectif: req.body.objectif,
      niveau: req.body.niveau,
    });

    const updated = await infoService.updateInformations(info);
    res.json(updated);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createInformations,
  getInformations,
  updateInformations
};
