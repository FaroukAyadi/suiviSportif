const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");
const path = require("path");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API Gestion Sportif",
      version: "1.0.0",
      description: "Documentation de l'API Mobile/Web du projet sportif",
    },
    servers: [
      {
        url: "http://localhost:5000",
      }
    ],
  },

  apis: [
    path.join(__dirname, "../routes/mobile/*.js"),
    path.join(__dirname, "../routes/web/*.js"),
    path.join(__dirname, "../models/*.js"),
    path.join(__dirname, "../services/*.js"),
    path.join(__dirname, "../controllers/*.js"),
  ],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = (app) => {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};
