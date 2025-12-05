const analyseSeanceRepository = require("../repositories/analyseSeanceRepository");
const seanceRepository = require("../repositories/seanceRepository");
const seanceExerciceRepository = require("../repositories/seanceExerciceRepository");

const analyserSeance = async (seanceId, utilisateurId) => {

  const seance = await seanceRepository.findById(seanceId);
  if (!seance) throw new Error("Séance introuvable");

  const totalExercices = seance.exercices.length;
  let scoreCumule = 0;
  let nbExercicesReussis = 0;
  const axes = [];

  // analyser chaque exercice
  for (let seanceExoId of seance.exercices) {
    const details = await seanceExerciceRepository.findById(seanceExoId);

    const titre = details.exercice?.titre || "exercice";
    const reco = details.recommande;
    const realise = details.realise;

    if (!realise || realise.length === 0) {
      axes.push(`Aucune série réalisée pour ${titre}`);
    }

    let pointsObtenus = 0;

    // comparer le réalisé avec les recommandations
    for (const serie of realise) {
      if (serie.charge >= reco.charge) pointsObtenus += 25;
      else axes.push(`Augmenter la charge sur ${titre}`);

      if (serie.repetitions >= reco.repetitions) pointsObtenus += 25;
      else axes.push(`Augmenter les répétitions sur ${titre}`);

      if (serie.tempsRepos <= reco.tempsRepos) pointsObtenus += 25;
      else axes.push(`Réduire le temps de repos sur ${titre}`);

      pointsObtenus += 25;
    }

    // verifier si toutes les séries sont complètes
    if (realise.length <= reco.series) {
      axes.push(`Compléter toutes les séries sur ${titre}`);
    }

    // score final pour cet exercice
    const scoreExo = Math.round(pointsObtenus / reco.series);
    scoreCumule += scoreExo;
  }

  const scoreGlobal = Math.round(scoreCumule / totalExercices);

  const tauxReussite = Math.round((nbExercicesReussis / totalExercices) * 100);

  const analyse = await analyseSeanceRepository.create({
    seance: seanceId,
    utilisateur: utilisateurId,
    scoreGlobal,
    tauxReussite,
    axesAmelioration: [...new Set(axes)],
    date: new Date(),
  });

  return analyse;
};

const getAnalyseById = (id) => analyseSeanceRepository.findById(id);

const getAnalysesByUser = (userId) => analyseSeanceRepository.findAllByUser(userId);

module.exports = {
  analyserSeance,
  getAnalyseById,
  getAnalysesByUser,
};
