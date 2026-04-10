const pool = require("../config/db");

async function getProducts(_req, res) {
  try {
    const [products] = await pool.query("SELECT * FROM productos ORDER BY id DESC");
    return res.json(products);
  } catch (error) {
    return res.status(500).json({ message: "Error al listar productos.", error: error.message });
  }
}

async function getProductById(req, res) {
  try {
    const [products] = await pool.query("SELECT * FROM productos WHERE id = ?", [req.params.id]);

    if (products.length === 0) {
      return res.status(404).json({ message: "Producto no encontrado." });
    }

    return res.json(products[0]);
  } catch (error) {
    return res.status(500).json({ message: "Error al consultar producto.", error: error.message });
  }
}

async function createProduct(req, res) {
  const { nombre, descripcion, precio, stock } = req.body;

  if (!nombre || precio === undefined || stock === undefined) {
    return res.status(400).json({ message: "Nombre, precio y stock son obligatorios." });
  }

  try {
    const [result] = await pool.query(
      "INSERT INTO productos (nombre, descripcion, precio, stock) VALUES (?, ?, ?, ?)",
      [nombre, descripcion || null, precio, stock]
    );

    return res.status(201).json({
      message: "Producto creado correctamente.",
      product: {
        id: result.insertId,
        nombre,
        descripcion: descripcion || null,
        precio,
        stock,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Error al crear producto.", error: error.message });
  }
}

async function updateProduct(req, res) {
  const { nombre, descripcion, precio, stock } = req.body;

  if (!nombre || precio === undefined || stock === undefined) {
    return res.status(400).json({ message: "Nombre, precio y stock son obligatorios." });
  }

  try {
    const [result] = await pool.query(
      "UPDATE productos SET nombre = ?, descripcion = ?, precio = ?, stock = ? WHERE id = ?",
      [nombre, descripcion || null, precio, stock, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Producto no encontrado." });
    }

    return res.json({
      message: "Producto actualizado correctamente.",
      product: {
        id: Number(req.params.id),
        nombre,
        descripcion: descripcion || null,
        precio,
        stock,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Error al actualizar producto.", error: error.message });
  }
}

async function deleteProduct(req, res) {
  try {
    const [result] = await pool.query("DELETE FROM productos WHERE id = ?", [req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Producto no encontrado." });
    }

    return res.json({ message: "Producto eliminado correctamente." });
  } catch (error) {
    return res.status(500).json({ message: "Error al eliminar producto.", error: error.message });
  }
}

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};

