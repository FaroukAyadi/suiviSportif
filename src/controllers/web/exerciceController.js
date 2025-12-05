const Exercice = require("../../models/exerciceModel");
const exerciceService = require("../../services/exerciceService");

const getAllExercices = async (req, res) => {
  try {
    const exercices = await exerciceService.getAllExercices();
    res.render("web/list", { exercices });
  } catch (error) {
    res.status(500).render("error", { message: error.message });
  }
};

const showCreateForm = (req, res) => {
  res.render("web/create");
};

const createExercice = async (req, res) => {
  try {

    const exercice = new Exercice({
      titre: req.body.titre,
      description: req.body.description,
      groupeMusculaire: req.body.groupeMusculaire,
      equipement: req.body.equipement,
      typeExercice: req.body.typeExercice,
      difficulte: req.body.difficulte,
      imageURL: req.body.imageURL,
      videoURL: req.body.videoURL,

      charges: {
        debutant: Number(req.body["charges.debutant"]) || 0,
        intermediaire: Number(req.body["charges.intermediaire"]) || 0,
        avance: Number(req.body["charges.avance"]) || 0,
      }
    });

    await exerciceService.createExercice(exercice);

    res.redirect("/admin/exercices");

  } catch (error) {
    res.render("web/create", {
      error: error.message,
      old: req.body
    });
  }
};

const showEditForm = async (req, res) => {
  try {
    const exercice = await exerciceService.getExerciceById(req.params.id);

    if (!exercice) {
      return res.status(404).render("error", { message: "Exercice non trouvé" });
    }

    res.render("web/edit", { exercice });
  } catch (error) {
    res.status(500).render("error", { message: error.message });
  }
};

const updateExercice = async (req, res) => {
  try {
    const exercice = new Exercice({
      _id: req.params.id,
      titre: req.body.titre,
      description: req.body.description,
      groupeMusculaire: req.body.groupeMusculaire,
      equipement: req.body.equipement,
      typeExercice: req.body.typeExercice,
      difficulte: req.body.difficulte,
      imageURL: req.body.imageURL,
      videoURL: req.body.videoURL,
      charges: {
        debutant: Number(req.body["charges.debutant"]) || 0,
        intermediaire: Number(req.body["charges.intermediaire"]) || 0,
        avance: Number(req.body["charges.avance"]) || 0,
      }
    });

    await exerciceService.updateExercice(exercice);

    res.redirect("/admin/exercices");
  } catch (error) {
    res.render("web/edit", {
      error: error.message,
      exercice: req.body
    });
  }
};

const deleteExercice = async (req, res) => {
  try {
    await exerciceService.deleteExercice(req.params.id);
    res.redirect("/admin/exercices");
  } catch (error) {
    res.status(500).render("error", { message: error.message });
  }
};

const searchExercices = async (req, res) => {
  try {
    const exercices = await exerciceService.searchExercices(req.query);
    res.render("web/list", { exercices });
  } catch (error) {
    res.status(500).render("error", { message: error.message });
  }
};

module.exports = {
  getAllExercices,
  showCreateForm,
  createExercice,
  showEditForm,
  updateExercice,
  deleteExercice,
  searchExercices
};
