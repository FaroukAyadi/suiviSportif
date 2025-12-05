const { signup, login } = require("../../services/authService");

registerSportif = async (req, res) => {
  try {
    const result = await signup(req.body);

    res.status(201).json({
      message: "Utilisateur créé",
      utilisateur: result.utilisateur,
      token: result.token,
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

loginSportif = async (req, res) => {
  try {
    const { email, motdepasse } = req.body;

    const result = await login(email, motdepasse);

    res.status(200).json({
      message: "Connexion réussie",
      utilisateur: result.utilisateur,
      token: result.token,
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = {
  registerSportif,
  loginSportif
};