import express from "express";
import { PrismaClient } from "@prisma/client";
import path from "path";

const app = express();
const prisma = new PrismaClient();

app.use(express.json());
app.use(express.static("public")); // 🔹 Sirve archivos HTML/CSS/JS

// 🔹 Servir la interfaz web al visitar "/"
const __dirnamePath = path.resolve();
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirnamePath, "public", "index.html"));
});

// 🔹 Registro de usuario
app.post("/register", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await prisma.user.create({
      data: { email, password },
    });
    res.json({ message: "Usuario creado correctamente ✅" });
  } catch (error) {
    res.status(400).json({ error: "El correo ya está registrado" });
  }
});

// 🔹 Login
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || user.password !== password) {
    return res.status(401).json({ error: "Credenciales incorrectas ❌" });
  }

  res.json({ message: "Login exitoso 🎉" });
});

// 🔹 Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en el puerto ${PORT}`));
