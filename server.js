import express from "express";
const app = express();

app.get("/", (req, res) => {
  res.json({ ok: true, message: "API VintyOps en ligne 🚀" });
});

app.listen(8080, () => console.log("Serveur lancé sur http://localhost:8080"));
