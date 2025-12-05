const express = require("express");
const router = express.Router();

const sportifAuthController = require("../../controllers/mobile/authController");
const {
  validateRegisterSportif,
  validateLogin,
  handleValidationErrors,
} = require("../../middlewares/validationMiddleware");

/**
 * @swagger
 * tags:
 *   name: Auth Mobile
 *   description: Authentification pour les sportifs
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     AuthRegister:
 *       type: object
 *       required:
 *         - nom
 *         - prenom
 *         - email
 *         - motdepasse
 *       properties:
 *         nom:
 *           type: string
 *           example: Farouk
 *         prenom:
 *           type: string
 *           example: Ayadi
 *         email:
 *           type: string
 *           example: sportif@gmail.com
 *         motdepasse:
 *           type: string
 *           example: azerty123
 *
 *     AuthLogin:
 *       type: object
 *       required:
 *         - email
 *         - motdepasse
 *       properties:
 *         email:
 *           type: string
 *           example: sportif@gmail.com
 *         motdepasse:
 *           type: string
 *           example: azerty123
 */

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Inscription d'un nouveau sportif
 *     tags: [Auth Mobile]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AuthRegister'
 *     responses:
 *       201:
 *         description: Utilisateur créé avec succès
 *       400:
 *         description: Erreur de validation
 */
router.post(
  "/register",
  validateRegisterSportif,
  handleValidationErrors,
  sportifAuthController.registerSportif
);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Connexion d'un sportif
 *     tags: [Auth Mobile]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AuthLogin'
 *     responses:
 *       200:
 *         description: Connexion réussie
 *       400:
 *         description: Identifiants incorrects
 */
router.post(
  "/login",
  validateLogin,
  handleValidationErrors,
  sportifAuthController.loginSportif
);

module.exports = router;
