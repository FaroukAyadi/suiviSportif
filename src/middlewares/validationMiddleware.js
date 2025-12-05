const { body, validationResult } = require("express-validator");

const validateRegisterSportif = [
  body("nom")
    .notEmpty()
    .withMessage("Nom obligatoire")
    .isLength({ min: 2 })
    .withMessage("Nom trop court"),

  body("prenom")
    .notEmpty()
    .withMessage("Prénom obligatoire")
    .isLength({ min: 2 })
    .withMessage("Prénom trop court"),

  body("email")
    .notEmpty()
    .withMessage("Email obligatoire")
    .isEmail()
    .withMessage("Format email invalide"),

  body("motdepasse")
    .notEmpty()
    .withMessage("Mot de passe obligatoire")
    .isLength({ min: 6 })
    .withMessage("6 caractères minimum"),
];

const validateLogin = [
  body("email")
    .notEmpty()
    .withMessage("Email obligatoire")
    .isEmail()
    .withMessage("Email invalide"),

  body("motdepasse").notEmpty().withMessage("Mot de passe obligatoire"),
];

const validateInfoPerso = [
  body("userId").optional().isString(),

  body("poids")
    .notEmpty()
    .withMessage("Poids obligatoire")
    .isFloat({ min: 30, max: 300 })
    .withMessage("Poids invalide"),

  body("taille")
    .notEmpty()
    .withMessage("Taille obligatoire")
    .isFloat({ min: 100, max: 250 })
    .withMessage("Taille invalide"),

  body("age")
    .notEmpty()
    .withMessage("Âge obligatoire")
    .isInt({ min: 12, max: 90 })
    .withMessage("Âge invalide"),

  body("sexe")
    .notEmpty()
    .withMessage("Sexe obligatoire")
    .isIn(["homme", "femme"])
    .withMessage("Sexe invalide"),

  body("objectif")
    .notEmpty()
    .withMessage("Objectif obligatoire")
    .isIn(["perte de poids", "prise de masse", "endurance", "forme générale"])
    .withMessage("Objectif invalide"),

  body("niveau")
    .notEmpty()
    .withMessage("Niveau obligatoire")
    .isIn(["débutant", "intermédiaire", "avancé"])
    .withMessage("Niveau invalide"),
];

const validateExercice = [
  body("titre").notEmpty().withMessage("Titre obligatoire"),
  body("groupeMusculaire")
    .notEmpty()
    .isIn([
      "pectoraux",
      "dos",
      "épaules",
      "biceps",
      "triceps",
      "avant-bras",
      "jambes",
      "abdominaux",
      "fessiers",
      "cardio",
    ])
    .withMessage("Groupe musculaire invalide"),
  body("equipement")
    .notEmpty()
    .isIn([
      "haltères",
      "barre",
      "machine",
      "élastique",
      "poids du corps",
      "aucun",
    ])
    .withMessage("Équipement invalide"),
  body("typeExercice")
    .notEmpty()
    .isIn(["musculation", "cardio", "HIIT", "étirement"])
    .withMessage("Type d'exercice invalide"),
  body("charges.debutant").isFloat({ min: 0 }),
  body("charges.intermediaire").isFloat({ min: 0 }),
  body("charges.avance").isFloat({ min: 0 }),
];

const validateUpdateUtilisateur = [
  body("nom").optional().notEmpty(),
  body("prenom").optional().notEmpty(),
  body("email").optional().isEmail(),
];

function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);

  if (errors.isEmpty()) return next();

  const formatted = errors.array().map((err) => ({
    champ: err.param,
    message: err.msg,
  }));

  const first = formatted[0];

  if (req.headers.accept && req.headers.accept.includes("text/html")) {
    return res.status(400).render("error", { message: first.message });
  }

  return res.status(400).json({
    message: "Erreurs de validation",
    erreurs: formatted,
  });
}

module.exports = {
  validateRegisterSportif,
  validateLogin,
  validateInfoPerso,
  validateExercice,
  validateUpdateUtilisateur,
  handleValidationErrors,
};
