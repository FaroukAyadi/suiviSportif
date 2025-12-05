const express = require("express");
const router = express.Router();
const routineController = require("../../controllers/mobile/routineController");

/**
 * @swagger
 * tags:
 *   name: Routines
 *   description: API Mobile - Gestion des routines
 */


/**
 * @swagger
 * /api/routines/{id}:
 *   get:
 *     summary: Récupérer une routine par ID
 *     tags: [Routines]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Routine trouvée
 *       404:
 *         description: Routine introuvable
 */
router.get("/:id", routineController.getRoutineById);

module.exports = router;
