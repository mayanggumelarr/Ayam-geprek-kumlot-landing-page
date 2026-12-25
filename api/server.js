const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors()); // supaya web di Live Server (port 5500) boleh mengakses API
app.use(express.json()); // supaya bisa membaca body JSON

// Data disimpan di memori: kembali ke awal kalau server di-restart
let products = [
  {
    id: 1,
    name: "Geprek Bakar Jeletot",
    description: "Ayam geprek bakar dengan sambal jeletot ekstra pedas, nasi, lalapan, es teh.",
    price: 19000,
    image: "assets/geprek-bakar.png",
  },
  {
    id: 2,
    name: "Geprek Bakar Special Mozarella",
    description: "Ayam geprek bakar sambal pedas, lelehan keju mozarella, nasi, lalapan, es teh.",
    price: 23000,
    image: "assets/geprek-keju.png",
  },
  {
    id: 3,
    name: "Geprek Bakar Indomie",
    description: "Ayam geprek bakar dengan sambal pedas, indomie goreng spesial, lalapan, es teh.",
    price: 21000,
    image: "assets/geprek-noodlet.png",
  },
];
let nextId = 4;

const findProduct = (req) => products.find((p) => p.id === Number(req.params.id));
const notFound = (res) => res.status(404).json({ message: "Produk tidak ditemukan" });

// READ semua
app.get("/api/products", (req, res) => res.json(products));

// READ satu
app.get("/api/products/:id", (req, res) => {
  const product = findProduct(req);
  if (!product) return notFound(res);
  res.json(product);
});

// CREATE
app.post("/api/products", (req, res) => {
  const { name, description, price, image } = req.body ?? {};
  if (!name || typeof price !== "number") {
    return res.status(400).json({ message: "name wajib diisi dan price harus angka" });
  }
  const product = {
    id: nextId++,
    name,
    description: description ?? "",
    price,
    image: image ?? "assets/geprek.png",
  };
  products.push(product);
  res.status(201).json(product);
});

// UPDATE sebagian
app.patch("/api/products/:id", (req, res) => {
  const product = findProduct(req);
  if (!product) return notFound(res);
  const { name, description, price, image } = req.body ?? {};
  if (price !== undefined && typeof price !== "number") {
    return res.status(400).json({ message: "price harus angka" });
  }
  Object.assign(product, JSON.parse(JSON.stringify({ name, description, price, image })));
  res.json(product);
});

// DELETE
app.delete("/api/products/:id", (req, res) => {
  const product = findProduct(req);
  if (!product) return notFound(res);
  products = products.filter((p) => p !== product);
  res.status(204).end();
});

app.listen(3000, "localhost", () => console.log("API jalan di http://localhost:3000/api/products"));