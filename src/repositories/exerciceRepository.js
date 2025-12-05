const Exercice = require("../models/exerciceModel");

const findAll = () => Exercice.find();

const findAllByFilters = (filters) => Exercice.find(filters);

const findById = (id) => Exercice.findById(id);

const create = (exercice) => Exercice.create(exercice);

const update = (id, exercice) => Exercice.findByIdAndUpdate(id, exercice, { new: true });

const remove = (id) => Exercice.findByIdAndDelete(id);

module.exports = { findAll, findAllByFilters, findById, create, update, remove };
