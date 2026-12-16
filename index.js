import express from "express";
import { error, log } from "node:console";
import { DatabaseSync } from "node:sqlite";
const db = new DatabaseSync("shop.db");
const app = express();
app.use(express.json());
app.get("/", (req, res) => {
  res.send("hi ");
});
app.get("/phones", (req, res) => {
  const { maxPrice } = req.query;
  const { brand } = req.query;

  if (maxPrice) {
    const phones = db
      .prepare("SELECT * FROM phones WHERE price <= ?")
      .all(Number(maxPrice));
    return res.json(phones);
  } else if (brand) {
    const phone = db.prepare("SELECT * FROM phones WHERE brand = ?").all(brand);
    return res.json(phone);
  }

  const allPhones = db.prepare("SELECT * FROM phones").all();
  res.json(allPhones);
});

app.get("/phones/:id", (req, res) => {
  const id = Number(req.params.id);
  const phone = db.prepare("SELECT * FROM phones WHERE id =?").get(id);

  if (!phone) {
    return res.status(404).json({ error: "oldohgui bn" });
  }
  res.json(phone);
});
app.post("/phones", (req, res) => {
  const { name, brand, price, stock } = req.body;
  const insert = db.prepare(
    "INSERT INTO phones (name,brand,price,stock)VALUES(?,?,?,?)",
  );
  const result = insert.run(name, brand, price, stock);
  return res.status(201).json({ message: "success" });
});
app.put("/phones/:id", (req, res) => {
  const { price } = req.body;
  const id = Number(req.params.id);
  const UPDATEp = db.prepare("UPDATE phones SET price=? WHERE id=?");
  const result = UPDATEp.run(price, id);
  console.log(result);
  return res.status(200).json({ message: "success" });
});
app.delete("/phones/:id", (req, res) => {
  const id = Number(req.params.id);
  const deleteAction = db.prepare("DELETE FROM phones WHERE id =?");
  const resultAction = deleteAction.run(id);
  console.log(resultAction);

  return res.status(200).json({ message: "success" });
});
app.listen(7000, () => {
  console.log("http://localhost:7000");
});
