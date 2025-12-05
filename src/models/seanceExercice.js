const mongoose = require("mongoose");

const seanceExerciceSchema = new mongoose.Schema({
  seance: { type: mongoose.Schema.Types.ObjectId, ref: "Seance", required: true },
  exercice: { type: mongoose.Schema.Types.ObjectId, ref: "Exercice", required: true },

  recommande: {
    charge: { type: Number, min: 0, default: 0 },
    series: { type: Number, min: 0, default: 0 },
    repetitions: { type: Number, min: 0, default: 0 },
    tempsRepos: { type: Number, min: 0, default: 60 }
  },

  realise: [
    {
      charge: { type: Number, min: 0 },
      repetitions: { type: Number, min: 1 },
      tempsRepos: { type: Number, min: 0 },
      date: { type: Date }
    }
  ],

  termine: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model("SeanceExercice", seanceExerciceSchema);
