const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const path = require("path");

const authRoutes = require("./routes/auth.routes");
const productRoutes = require("./routes/product.routes");

const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

app.get("/api", (_req, res) => {
  res.json({
    message: "API REST con MySQL y JWT funcionando.",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/productos", productRoutes);
app.use(express.static(path.join(__dirname, "..", "public")));

app.use((_req, res) => {
  res.status(404).json({ message: "Ruta no encontrada." });
});

module.exports = app;
