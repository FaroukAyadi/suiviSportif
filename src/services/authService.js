const bcrypt = require("bcrypt");
const Utilisateur = require("../models/utilisateurModel");
const generateToken = require("../utils/jwt");

const signup = async (data) => {
  const { nom, prenom, email, motdepasse } = data;

  const existingUser = await Utilisateur.findOne({ email });
  if (existingUser) throw new Error("Cet email est déjà utilisé");

  const utilisateur = new Utilisateur({
    nom,
    prenom,
    email,
    motdepasse,
    role: "sportif",
  });

  await utilisateur.save();

  const token = generateToken(utilisateur);

  return { utilisateur, token };
};

const login = async (email, motdepasse) => {
  const utilisateur = await Utilisateur.findOne({ email });
  if (!utilisateur) throw new Error("Email ou mot de passe invalide");

  const isMatch = await bcrypt.compare(motdepasse, utilisateur.motdepasse);
  if (!isMatch) throw new Error("Email ou mot de passe invalide");

  const token = generateToken(utilisateur);

  return { utilisateur, token };
};

module.exports = {
  signup,
  login
};
