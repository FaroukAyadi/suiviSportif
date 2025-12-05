const mongoose = require("mongoose");

const routineSchema = new mongoose.Schema({

  nom: { type: String, required: true },
  description: { type: String },
  dateCreation: { type: Date, default: Date.now },

  objectif: {
    type: String,
    enum: ["prise de masse", "perte de poids", "endurance", "force", "forme générale"],
    default: "forme générale",
  },
  typeEntrainement: {
    type: String,
    enum: ["musculation", "cardio", "HIIT", "crossfit", "mixte"],
    default: "musculation",
  },

  seances: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Seance",
    },
  ],

});

module.exports = mongoose.model("Routine", routineSchema);