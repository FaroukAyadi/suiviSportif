const seanceExerciceRepository = require("../repositories/seanceExerciceRepository");

const saveExerciceRealise = async (seanceExerciceId, data) => {

  const seanceExo = await seanceExerciceRepository.findById(seanceExerciceId);
  if (!seanceExo) throw new Error("SeanceExercice introuvable");

  seanceExo.realise.push({
    charge: data.charge,
    repetitions: data.repetitions,
    tempsRepos: data.tempsRepos,
    date: new Date(),
  });

  if (seanceExo.realise.length >= seanceExo.recommande.series) {
    seanceExo.termine = true;
  }

  return seanceExerciceRepository.update(seanceExerciceId, seanceExo);
};

module.exports = { saveExerciceRealise };
