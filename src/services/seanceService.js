const seanceRepository = require("../repositories/seanceRepository");
const seanceExerciceService = require("./seanceExerciceService");
const Exercice = require("../models/exerciceModel");
const analyseSeanceService = require("./analyseSeanceService");

const generateSeance = async ({ routineId, groupes, info, imc, utilisateurId }) => {

  let seance = await seanceRepository.create({
    utilisateur: utilisateurId,
    routine: routineId,
    dureeTotale: 0,
    validee: false,
    exercices: [],
    pause: false,
    debut: null,
    fin: null,
  });

  // déterminer combien d’exercices par groupe
  let repartition = [];
  if (groupes.length === 1) repartition = [5];
  else if (groupes.length === 2) repartition = [4, 2];
  else if (groupes.length === 3) repartition = [2, 2, 2];

  // ajuster la difficulté si IMC trop haut ou trop bas
  if (imc >= 30 || imc < 18.5) {
    repartition = repartition.map((n) => Math.max(1, n - 1));
  }

  let exercices = [];

  // remplir le tableau d’exercices
  for (let i = 0; i < groupes.length; i++) {
    const exosGroupe = await Exercice.find({
      groupeMusculaire: groupes[i],
      difficulte: info.niveau,
    }).limit(repartition[i]);

    exercices.push(...exosGroupe);
  }

  for (let ex of exercices) {

    const charge = ex.estCardio ? 0
      : info.niveau === "débutant"
      ? ex.charges.debutant
      : info.niveau === "intermédiaire"
      ? ex.charges.intermediaire
      : ex.charges.avance;

    let repetitions =
      info.objectif === "prise de masse"
        ? 8
        : info.objectif === "force"
        ? 5
        : info.objectif === "endurance"
        ? 20
        : info.objectif === "perte de poids"
        ? 15
        : 12;

    if (imc >= 30) repetitions = Math.max(8, repetitions - 3);
    if (imc < 18.5) repetitions = Math.max(6, repetitions - 2);

    let repos =
      info.objectif === "force"
        ? 120
        : info.objectif === "prise de masse"
        ? 90
        : info.objectif === "endurance"
        ? 45
        : 60;

    if (age >= 40) repos += 15;

    const seanceExo = await seanceExerciceService.createSeanceExercice({
      seance: seance._id,
      exercice: ex._id,
      recommande: {
        charge,
        series: 4,
        repetitions,
        tempsRepos: repos,
      },
    });

    seance.exercices.push(seanceExo._id);
  }

  return seanceRepository.update(seance._id, { exercices: seance.exercices });
};

const startSeance = async (seanceId) => {
  return seanceRepository.update(seanceId, {
    debut: new Date(),
    pause: false,
  });
};

const pauseSeance = async (seanceId) => {
  const seance = await seanceRepository.findById(seanceId);
  return seanceRepository.update(seanceId, { pause: !seance.pause });
};

const finishSeance = async (seanceId) => {
  const seance = await seanceRepository.findById(seanceId).populate("exercices");

  const fin = new Date();
  const duree = Math.round((fin - new Date(seance.debut)) / 1000);

  const updated = await seanceRepository.update(seanceId, {
    fin,
    dureeTotale: duree,
  });

  const analyse = await analyseSeanceService.analyserSeance(
    seanceId,
    seance.utilisateur
  );

  return { seance: updated, analyse };
};

const findAllByUser = async (userId) => {
  return seanceRepository.findAllByUser(userId);
};

module.exports = {
  generateSeance,
  startSeance,
  pauseSeance,
  finishSeance,
  findAllByUser,
};
