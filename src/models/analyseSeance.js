const mongoose = require("mongoose");

const analyseSeanceSchema = new mongoose.Schema({
  seance: { type: mongoose.Schema.Types.ObjectId, ref: "Seance", required: true },

  utilisateur: { type: mongoose.Schema.Types.ObjectId, ref: "Utilisateur", required: true },

  scoreGlobal: { type: Number, min: 0, max: 100, required: true },

  tauxReussite: { type: Number, min: 0, max: 100, required: true },

  axesAmelioration: {
    type: [String],
    default: []
  }
}, { timestamps: true });

module.exports = mongoose.model("AnalyseSeance", analyseSeanceSchema);
