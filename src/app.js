const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const path = require("path");

const authRoutes = require("./routes/auth.routes");
const productRoutes = require("./routes/product.routes");
const pool = require("./config/db");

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

app.get("/api/health", async (_req, res) => {
  try {
    const connection = await pool.getConnection();
    await connection.ping();
    connection.release();

    res.json({
      ok: true,
      message: "API y base de datos operativas.",
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: "No fue posible conectar con la base de datos.",
    });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/productos", productRoutes);
app.use(express.static(path.join(__dirname, "..", "public")));

app.use((_req, res) => {
  res.status(404).json({ message: "Ruta no encontrada." });
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: "Error interno del servidor." });
});

module.exports = app;
