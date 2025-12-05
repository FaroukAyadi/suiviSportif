const InformationsPersonnelles = require("../models/InformationsPersonnellesModel");

const create = (info) => InformationsPersonnelles.create(info);
const findById = (id) => InformationsPersonnelles.findById(id);
const update = (id, info) => InformationsPersonnelles.findByIdAndUpdate(id, info, { new: true });

module.exports = { create, findById, update };
