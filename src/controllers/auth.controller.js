const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../config/db");

function normalizeEmail(email = "") {
  return email.trim().toLowerCase();
}

async function register(req, res) {
  const { nombre, email, password } = req.body;
  const cleanName = nombre ? nombre.trim() : "";
  const cleanEmail = normalizeEmail(email);

  if (!cleanName || !cleanEmail || !password) {
    return res.status(400).json({ message: "Todos los campos son obligatorios." });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: "La contrasena debe tener al menos 6 caracteres." });
  }

  try {
    const [existingUsers] = await pool.query("SELECT id FROM usuarios WHERE email = ?", [cleanEmail]);

    if (existingUsers.length > 0) {
      return res.status(409).json({ message: "El correo ya esta registrado." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await pool.query(
      "INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)",
      [cleanName, cleanEmail, hashedPassword]
    );

    return res.status(201).json({
      message: "Usuario registrado correctamente.",
      user: {
        id: result.insertId,
        nombre: cleanName,
        email: cleanEmail,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Error al registrar usuario.", error: error.message });
  }
}

async function login(req, res) {
  const { email, password } = req.body;
  const cleanEmail = normalizeEmail(email);

  if (!cleanEmail || !password) {
    return res.status(400).json({ message: "Email y password son obligatorios." });
  }

  try {
    const [users] = await pool.query("SELECT * FROM usuarios WHERE email = ?", [cleanEmail]);

    if (users.length === 0) {
      return res.status(401).json({ message: "Credenciales invalidas." });
    }

    const user = users[0];
    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      return res.status(401).json({ message: "Credenciales invalidas." });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, nombre: user.nombre },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );

    return res.json({
      message: "Inicio de sesion exitoso.",
      token,
      user: {
        id: user.id,
        nombre: user.nombre,
        email: user.email,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Error al iniciar sesion.", error: error.message });
  }
}

async function me(req, res) {
  try {
    const [users] = await pool.query("SELECT id, nombre, email, created_at FROM usuarios WHERE id = ?", [
      req.user.id,
    ]);

    if (users.length === 0) {
      return res.status(404).json({ message: "Usuario no encontrado." });
    }

    return res.json({ user: users[0] });
  } catch (error) {
    return res.status(500).json({ message: "Error al consultar la sesion.", error: error.message });
  }
}

module.exports = {
  register,
  login,
  me,
};
