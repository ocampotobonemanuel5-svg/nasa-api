const pool = require("../config/db");

function parseProductId(id) {
  const parsedId = Number(id);
  return Number.isInteger(parsedId) && parsedId > 0 ? parsedId : null;
}

function validateProductPayload({ nombre, precio, stock }) {
  const cleanName = nombre ? nombre.trim() : "";
  const numericPrice = Number(precio);
  const numericStock = Number(stock);

  if (!cleanName || precio === undefined || stock === undefined) {
    return { error: "Nombre, precio y stock son obligatorios." };
  }

  if (Number.isNaN(numericPrice) || numericPrice < 0) {
    return { error: "El precio debe ser un numero mayor o igual a 0." };
  }

  if (!Number.isInteger(numericStock) || numericStock < 0) {
    return { error: "El stock debe ser un numero entero mayor o igual a 0." };
  }

  return {
    value: {
      nombre: cleanName,
      precio: numericPrice,
      stock: numericStock,
    },
  };
}

async function getProducts(_req, res) {
  try {
    const [products] = await pool.query("SELECT * FROM productos ORDER BY id DESC");
    return res.json(products);
  } catch (error) {
    return res.status(500).json({ message: "Error al listar productos.", error: error.message });
  }
}

async function getProductById(req, res) {
  const productId = parseProductId(req.params.id);

  if (!productId) {
    return res.status(400).json({ message: "El id del producto no es valido." });
  }

  try {
    const [products] = await pool.query("SELECT * FROM productos WHERE id = ?", [productId]);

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
  const validation = validateProductPayload({ nombre, precio, stock });

  if (validation.error) {
    return res.status(400).json({ message: validation.error });
  }

  try {
    const [result] = await pool.query(
      "INSERT INTO productos (nombre, descripcion, precio, stock) VALUES (?, ?, ?, ?)",
      [
        validation.value.nombre,
        descripcion ? descripcion.trim() : null,
        validation.value.precio,
        validation.value.stock,
      ]
    );

    return res.status(201).json({
      message: "Producto creado correctamente.",
      product: {
        id: result.insertId,
        nombre: validation.value.nombre,
        descripcion: descripcion ? descripcion.trim() : null,
        precio: validation.value.precio,
        stock: validation.value.stock,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Error al crear producto.", error: error.message });
  }
}

async function updateProduct(req, res) {
  const { nombre, descripcion, precio, stock } = req.body;
  const productId = parseProductId(req.params.id);
  const validation = validateProductPayload({ nombre, precio, stock });

  if (!productId) {
    return res.status(400).json({ message: "El id del producto no es valido." });
  }

  if (validation.error) {
    return res.status(400).json({ message: validation.error });
  }

  try {
    const [result] = await pool.query(
      "UPDATE productos SET nombre = ?, descripcion = ?, precio = ?, stock = ? WHERE id = ?",
      [
        validation.value.nombre,
        descripcion ? descripcion.trim() : null,
        validation.value.precio,
        validation.value.stock,
        productId,
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Producto no encontrado." });
    }

    return res.json({
      message: "Producto actualizado correctamente.",
      product: {
        id: productId,
        nombre: validation.value.nombre,
        descripcion: descripcion ? descripcion.trim() : null,
        precio: validation.value.precio,
        stock: validation.value.stock,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Error al actualizar producto.", error: error.message });
  }
}

async function deleteProduct(req, res) {
  const productId = parseProductId(req.params.id);

  if (!productId) {
    return res.status(400).json({ message: "El id del producto no es valido." });
  }

  try {
    const [result] = await pool.query("DELETE FROM productos WHERE id = ?", [productId]);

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
