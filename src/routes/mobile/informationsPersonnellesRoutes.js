const express = require("express");
const router = express.Router();
const info = require("../../controllers/mobile/informationsPersonnellesController");
const { validateInfoPerso, handleValidationErrors } = require("../../middlewares/validationMiddleware");

/**
 * @swagger
 * tags:
 *   name: Informations Personnelles
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     InformationsPersonnelles:
 *       type: object
 *       required:
 *         - poids
 *         - taille
 *         - age
 *         - sexe
 *         - objectif
 *         - niveau
 *       properties:
 *         poids:
 *           type: number
 *           example: 70
 *         taille:
 *           type: number
 *           example: 175
 *         age:
 *           type: number
 *           example: 25
 *         sexe:
 *           type: string
 *           enum: [homme, femme]
 *           example: homme
 *         objectif:
 *           type: string
 *           enum: [perte de poids, prise de masse, endurance, forme générale]
 *           example: prise de masse
 *         niveau:
 *           type: string
 *           enum: [débutant, intermédiaire, avancé]
 *           example: intermédiaire
 *         
 *         userId:
 *           type: string
 *           description: ID utilisateur associé
 */

/**
 * @swagger
 * /api/informations:
 *   post:
 *     summary: Créer les informations personnelles d'un utilisateur
 *     tags: [Informations Personnelles]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/InformationsPersonnelles'
 *     responses:
 *       200:
 *         description: Informations créées
 */
router.post(
  "/",
  validateInfoPerso,
  handleValidationErrors,
  info.createInformations
);
/**
 * @swagger
 * /api/informations/{id}:
 *   get:
 *     summary: Récupérer les informations personnelles
 *     tags: [Informations Personnelles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Informations trouvées
 *       404:
 *         description: Informations introuvables
 */
router.get("/:id", info.getInformations);

/**
 * @swagger
 * /api/informations/{id}:
 *   put:
 *     summary: Mettre à jour les informations personnelles
 *     tags: [Informations Personnelles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/InformationsPersonnelles'
 *     responses:
 *       200:
 *         description: Informations mises à jour
 */
router.put("/:id", info.updateInformations);

module.exports = router;
