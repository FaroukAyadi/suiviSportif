const express = require("express");
const router = express.Router();

const exerciceController = require("../../controllers/web/exerciceController");
const authAdmin = require("../../middlewares/authAdmin");
const { validateExercice, handleValidationErrors } = require("../../middlewares/validationMiddleware");

router.use(authAdmin);

router.get("/", exerciceController.getAllExercices);

router.get("/create", exerciceController.showCreateForm);

router.post("/create", validateExercice, handleValidationErrors, exerciceController.createExercice);

router.get("/:id/edit", exerciceController.showEditForm);

router.post("/:id/edit", validateExercice, handleValidationErrors, exerciceController.updateExercice);
router.get("/:id/delete", exerciceController.deleteExercice);

router.get("/search", exerciceController.searchExercices);

module.exports = router;
