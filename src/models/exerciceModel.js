const mongoose = require("mongoose");

const exerciceSchema = new mongoose.Schema({
  titre: { type: String, required: true },

  description: { type: String },

  groupeMusculaire: {
    type: String,
    enum: [
      "pectoraux", "dos", "épaules", "biceps", "triceps",
      "avant-bras", "jambes", "abdominaux", "fessiers", "cardio"
    ],
    required: true
  },

  equipement: {
    type: String,
    enum: ["haltères", "barre", "machine", "élastique", "poids du corps", "aucun"],
    required: true
  },

  typeExercice: {
    type: String,
    enum: ["musculation", "cardio", "HIIT", "étirement"],
    required: true
  },

  difficulte: {
    type: String,
    enum: ["débutant", "intermédiaire", "avancé"],
    required: true
  },

  imageURL: { type: String },

  videoURL: { type: String },

  charges: {
    debutant: { type: Number, min: 0, required: true },
    intermediaire: { type: Number, min: 0, required: true },
    avance: { type: Number, min: 0, required: true }
  },

  estCardio: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model("Exercice", exerciceSchema);
