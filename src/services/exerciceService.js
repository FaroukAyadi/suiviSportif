const exerciceRepository = require("../repositories/exerciceRepository");

const getAllExercices = () => {
  return exerciceRepository.findAll();
};

const getExerciceById = (id) => {
  return exerciceRepository.findById(id);
};

const createExercice = (exercice) => {
  return exerciceRepository.create(exercice);
};


const updateExercice = (exercice) => {
  return exerciceRepository.update(exercice.id, exercice);
};

const deleteExercice = (id) => {
  return exerciceRepository.remove(id);
};

const searchExercices = (query) => {
  let exercices = {};

  if (query.titre) {
    exercices.titre = query.titre;
  }

  if (query.groupeMusculaire) {
    exercices.groupeMusculaire = query.groupeMusculaire;
  }

  if (query.equipement) {
    exercices.equipement = query.equipement;
  }

  if (query.difficulte) {
    exercices.difficulte = query.difficulte;
  }

  if (query.typeExercice) {
    exercices.typeExercice = query.typeExercice;
  }

  return exerciceRepository.findAllByFilters(exercices);
};

module.exports = {
  getAllExercices,
  getExerciceById,
  createExercice,
  updateExercice,
  deleteExercice,
  searchExercices
};
