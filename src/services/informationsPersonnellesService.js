const infoRepo = require("../repositories/informationsPersonnellesRepository");
const utilisateurRepo = require("../repositories/utilisateurRepository");
const routineService = require("./routineService");

const createInformations = async (infoData, userId) => {
  const savedInfo = await infoRepo.create(infoData);
  await utilisateurRepo.update(userId, {
    informationsPersonnelles: savedInfo._id
  });
  await routineService.generateRoutine(infoData, userId);
  return savedInfo;
};

const getInformations = (id) => {
  return infoRepo.findById(id);
};

const updateInformations = (id, data) => {
  return infoRepo.update(id, data);
};

module.exports = {
  createInformations,
  getInformations,
  updateInformations
};
