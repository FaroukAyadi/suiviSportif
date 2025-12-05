const Routine = require("../models/routineModel");

const create = (routine) => Routine.create(routine);

const findById = (id) =>
  Routine.findById(id)
    .populate({
      path: "seances",
      populate: {
        path: "exercices",
        populate: {
          path: "exercice",
          model: "Exercice"
        }
      }
    });
const update = (id, data) =>
  Routine.findByIdAndUpdate(id, data, { new: true });

module.exports = { create, findById, update };
