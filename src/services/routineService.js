const routineRepository = require("../repositories/routineRepository");
const seanceService = require("./seanceService");

const generateRoutine = async (info, userId) => {

  const imc = info.poids / Math.pow(info.taille / 100, 2);

  let split;

  // definir le split selon objectif
  if (info.objectif === "prise de masse") {
    split =
      info.sexe === "femme"
        ? [
            ["jambes", "fessiers"],
            ["dos", "biceps"],
            ["jambes", "cardio"],
            ["abdominaux"],
            ["épaules"],
          ]
        : [
            ["pectoraux", "triceps"],
            ["dos", "biceps"],
            ["biceps", "triceps", "avant-bras"],
            ["épaules"],
            ["jambes", "cardio"],
          ];
  } else if (info.objectif === "perte de poids") {
    split = [["jambes", "cardio"], ["cardio"], ["abdominaux", "cardio"]];
  } else if (info.objectif === "endurance") {
    split = [["cardio"], ["jambes"], ["abdominaux", "cardio"]];
  } else {
    split = [["pectoraux", "dos"], ["jambes"], ["épaules", "abdominaux"]];
  }

  const nbSeances = split.length;

  let routine = await routineRepository.create({
    nom: `Routine ${info.objectif} ${Date.now()}`,
    objectif: info.objectif,
    typeEntrainement: "musculation",
    description: "Routine générée automatiquement",
    seances: [],
  });

  for (let i = 0; i < nbSeances; i++) {
    const groupes = split[i];

    const seance = await seanceService.generateSeance({
      routineId: routine._id,
      groupes,
      info,
      imc,
      utilisateurId: userId,
    });

    routine.seances.push(seance._id);
  }

  routine = await routineRepository.update(routine._id, {
    seances: routine.seances,
  });

  return routine;
};

const getRoutine = async (id) => routineRepository.findById(id);

module.exports = { generateRoutine, getRoutine };
