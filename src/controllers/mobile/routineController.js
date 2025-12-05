const routineService = require("../../services/routineService");

const getRoutineById = async (req, res) => {
  try {
    const routine = await routineService.getRoutine(req.params.id);
    if (!routine) return res.status(404).json({ message: "Routine introuvable" });
    res.json(routine);  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getRoutineById
};
