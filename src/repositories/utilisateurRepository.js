const Utilisateur = require("../models/utilisateurModel");

const create = (data) => Utilisateur.create(data);
const findByEmail = (email) => Utilisateur.findOne({ email });
const findById = (id) => Utilisateur.findById(id);
const update = (id, data) => Utilisateur.findByIdAndUpdate(id, data, { new: true });

module.exports = {
  create,
  findByEmail,
  findById,
  update
};
