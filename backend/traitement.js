const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.post("/commande", (req, res) => {
  const formData = req.body;

  // lire le fichier JSON
  let data = JSON.parse(fs.readFileSync("../commandes.json", "utf8"));
  formData.date = new Date().toISOString();
  formData.id = Date.now();

  data.push(formData);

  fs.writeFileSync("../commandes.json", JSON.stringify(data, null, 2));

  res.send("commandes passées");
});

app.get("/commandes", (req, res) => {
  // lire le fichier JSON
  let data = JSON.parse(fs.readFileSync("../commandes.json", "utf8"));

  res.json(data);
});

app.delete("/commande/:id", (req, res) => {
  const id = parseInt(req.params.id);

  let data = JSON.parse(fs.readFileSync("../commandes.json", "utf8"));

  const newData = data.filter((order) => {
    return order.id != id;
  });

  if (newData.length == data.length) {
    return res.send("Commandes introuvables");
  }

  fs.writeFileSync("../commandes.json", JSON.stringify(newData, null, 2));

  res.send("commandes supprimées");
});

app.listen(8080, () => {
  console.log("Serveur en cours....");
});
