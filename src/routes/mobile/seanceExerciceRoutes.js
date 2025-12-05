const express = require("express");
const router = express.Router();

const seanceExerciceController = require("../../controllers/mobile/seanceExerciceController");

/**
 * @swagger
 * tags:
 *   name: Séance-Exercice
 *   description: Gestion des exercices réalisés dans une séance
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     SeanceExercice:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         seance:
 *           type: string
 *         exercice:
 *           type: string
 *         recommande:
 *           type: object
 *           properties:
 *             charge:
 *               type: number
 *             series:
 *               type: number
 *             repetitions:
 *               type: number
 *             tempsRepos:
 *               type: number
 *         realise:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               charge:
 *                 type: number
 *               repetitions:
 *                 type: number
 *               tempsRepos:
 *                 type: number
 *               date:
 *                 type: string
 *                 format: date-time
 *         termine:
 *           type: boolean
 */


/**
 * @swagger
 * /api/seanceExercice/{id}/realise:
 *   post:
 *     summary: Ajouter une série réalisée
 *     tags: [Séance-Exercice]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du SeanceExercice
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             example:
 *               charge: 22.5
 *               repetitions: 10
 *               tempsRepos: 75
 *     responses:
 *       200:
 *         description: Série enregistrée
 *       404:
 *         description: SeanceExercice introuvable
 */
router.post("/:id/realise", seanceExerciceController.saveExerciceRealise);

module.exports = router;
