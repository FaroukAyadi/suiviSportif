const SeanceExercice = require("../models/seanceExercice");

const create = (data) => SeanceExercice.create(data);

const findById = (id) => SeanceExercice.findById(id);

const update = (id, data) => SeanceExercice.findByIdAndUpdate(id, data, { new: true });

module.exports = { create, findById, update };
