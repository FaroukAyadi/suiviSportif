const express = require("express");
const router = express.Router();
const seanceController = require("../../controllers/mobile/seanceController");

/**
 * @swagger
 * tags:
 *   name: Séances
 *   description: Gestion des séances d'entraînement
 */

/**
 * @swagger
 * /api/seances/{id}/start:
 *   post:
 *     summary: Démarrer une séance
 *     tags: [Séances]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la séance
 *     responses:
 *       200:
 *         description: Séance démarrée
 */
router.post("/:id/start", seanceController.startSeance);

/**
 * @swagger
 * /api/seances/{id}/pause:
 *   post:
 *     summary: Mettre en pause / reprendre une séance
 *     tags: [Séances]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la séance
 *     responses:
 *       200:
 *         description: Statut de pause modifié
 */
router.post("/:id/pause", seanceController.pauseSeance);

/**
 * @swagger
 * /api/seances/{id}/finish:
 *   post:
 *     summary: Terminer une séance et générer une analyse
 *     tags: [Séances]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la séance
 *     responses:
 *       200:
 *         description: Séance terminée + analyse générée
 */
router.post("/:id/finish", seanceController.finishSeance);

/**
 * @swagger
 * /api/seances/user/{userId}:
 *   get:
 *     summary: Séances d'un utilisateur
 *     tags: [Séances]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du sportif
 *     responses:
 *       200:
 *         description: Liste des séances de l'utilisateur
 */
router.get("/user/:userId", seanceController.getSeanceByUser);

module.exports = router;
