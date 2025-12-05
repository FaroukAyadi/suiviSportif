const express = require("express");
const router = express.Router();
/**
 * @swagger
 * tags:
 *   name: Exercices
 *   description: API Mobile - Gestion des exercices
 */

/**
 * @swagger
 * /api/exercices:
 *   get:
 *     summary: Obtenir tous les exercices
 *     tags: [Exercices]
 *     responses:
 *       200:
 *         description: Liste des exercices
 */

/**
 * @swagger
 * /api/exercices/search:
 *   get:
 *     summary: Rechercher des exercices
 *     tags: [Exercices]
 *     parameters:
 *       - in: query
 *         name: titre
 *         schema:
 *           type: string
 *         required: false
 *         description: Titre ou mot clé à rechercher
 *       - in: query
 *         name: groupeMusculaire
 *         schema:
 *           type: string
 *         required: false
 *         description: Filtrer par groupe musculaire
 *       - in: query
 *         name: difficulté
 *         schema:
 *           type: string
 *         required: false
 *         description: Filtrer par difficulté
 *     responses:
 *       200:
 *         description: Exercices trouvés
 */

/**
 * @swagger
 * /api/exercices/{id}:
 *   get:
 *     summary: Obtenir un exercice par ID
 *     tags: [Exercices]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de l'exercice
 *     responses:
 *       200:
 *         description: Exercice trouvé
 *       404:
 *         description: Exercice introuvable
 */
const exerciceController = require("../../controllers/mobile/exerciceController");

router.get("/", exerciceController.getAllExercices);

router.get("/search", exerciceController.searchExercices);

router.get("/:id", exerciceController.getExerciceById);


module.exports = router;
