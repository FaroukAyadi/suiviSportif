const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const utilisateurSchema = new mongoose.Schema({
  nom: {
    type: String,
    required: [true, "Nom obligatoire"],
    minlength: 2
  },
  prenom: {
    type: String,
    required: [true, "Prénom obligatoire"],
    minlength: 2
  },
  email: {
    type: String,
    required: [true, "Email obligatoire"],
    unique: true,
    match: [/^\S+@\S+\.\S+$/, "Email invalide"]
  },
  motdepasse: {
    type: String,
    required: [true, "Mot de passe obligatoire"],
    minlength: 6
  },
  dateInscription: { type: Date, default: Date.now },
  role: {
    type: String,
    enum: ["sportif","admin"],
    default: "sportif"
  },
  informationsPersonnelles: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "InformationsPersonnelles"
  },
  routine: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Routine"
  }
}, { timestamps: true });

utilisateurSchema.pre("save", async function (next) {
  if (!this.isModified("motdepasse")) return next();
  this.motdepasse = await bcrypt.hash(this.motdepasse, 10);
  next();
});

utilisateurSchema.methods.comparePassword = async function (mdp) {
  return bcrypt.compare(mdp, this.motdepasse);
};

module.exports = mongoose.model("Utilisateur", utilisateurSchema);
