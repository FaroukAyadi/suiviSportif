const AnalyseSeance = require("../models/analyseSeance");

const create = (data) => AnalyseSeance.create(data);

const findById = (id) => AnalyseSeance.findById(id);

const findAllByUser = (userId) => AnalyseSeance.find({ utilisateur: userId });

module.exports = {
  create,
  findById,
  findAllByUser
};
