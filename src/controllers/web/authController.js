const { login } = require("../../services/authService");

renderLogin = (req, res) => {
  res.render("web/loginAdmin");
};

adminLogin = async (req, res) => {
  try {
    const { email, motdepasse } = req.body;

    const result = await login(email, motdepasse);

    if (!result || result.utilisateur.role !== "admin") {
      return res.render("error", { message: "Identifiants invalides" });
    }

    req.session.admin = {
      id: result.utilisateur._id,
      nom: result.utilisateur.nom,
      email: result.utilisateur.email,
      role: "admin"
    };

    res.redirect("/admin/exercices");

  } catch (err) {
    res.render("error", { message: err.message });
  }
};

adminLogout = (req, res) => {
  req.session.destroy(() => {
    res.redirect("/admin/login");
  });
};

module.exports = {
  renderLogin,
  adminLogin,
  adminLogout
};
