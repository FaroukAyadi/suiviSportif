const Seance = require("../models/seanceModel");

const create = (data) => Seance.create(data);

const findById = (id) => Seance.findById(id);

const update = (id, data) => Seance.findByIdAndUpdate(id, data, { new: true });

const findAllByUser = (userId) => Seance.find({ utilisateur: userId }).populate({ path: "exercices" });

module.exports = { create, findById, update, findAllByUser };