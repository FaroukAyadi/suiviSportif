const mongoose = require("mongoose");

const infoPersoSchema = new mongoose.Schema({
  poids: {
    type: Number,
    min: 30,
    max: 300,
    required: true
  },
  taille: {
    type: Number,
    min: 100,
    max: 250,
    required: true
  },
  age: {
    type: Number,
    min: 12,
    max: 90,
    required: true
  },
  sexe: {
    type: String,
    enum: ["homme", "femme"],
    required: true
  },
  objectif: {
    type: String,
    enum: ["perte de poids", "prise de masse", "endurance", "forme générale"],
    required: true
  },
  niveau: {
    type: String,
    enum: ["débutant", "intermédiaire", "avancé"],
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model("InformationsPersonnelles", infoPersoSchema);
