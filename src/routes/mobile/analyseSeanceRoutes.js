const express = require("express");
const router = express.Router();

const analyseSeanceController = require("../../controllers/mobile/analyseSeance");

/**
 * @swagger
 * tags:
 *   name: Analyses
 *   description: Analyse automatique des séances
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     AnalyseSeance:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         seance:
 *           type: string
 *         utilisateur:
 *           type: string
 *         scoreGlobal:
 *           type: number
 *         tauxReussite:
 *           type: number
 *         axesAmelioration:
 *           type: array
 *           items:
 *             type: string
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /api/analyses/utilisateur/{userId}:
 *   get:
 *     summary: Obtenir les analyses d’un utilisateur
 *     tags: [Analyses]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du sportif
 *     responses:
 *       200:
 *         description: Liste des analyses
 */
router.get("/utilisateur/:userId", analyseSeanceController.getAnalysesByUser);

module.exports = router;
