const mongoose = require("mongoose");

const seanceSchema = new mongoose.Schema({
  utilisateur: { type: mongoose.Schema.Types.ObjectId, ref: "Utilisateur", required: true },

  routine: { type: mongoose.Schema.Types.ObjectId, ref: "Routine" },

  dureeTotale: { type: Number, min: 0, default: 0 },

  validee: { type: Boolean, default: false },

  debut: { type: Date },
  pause: { type: Boolean, default: false },
  fin: { type: Date },

  exercices: [
    { type: mongoose.Schema.Types.ObjectId, ref: "SeanceExercice" }
  ]
}, { timestamps: true });

module.exports = mongoose.model("Seance", seanceSchema);
