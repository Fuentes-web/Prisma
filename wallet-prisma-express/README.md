# 💰 Wallet API - Prisma + Express + TypeScript

Proyecto backend de una **billetera digital básica**, desarrollado con **Express**, **Prisma ORM**, y **TypeScript**.  
Permite manejar usuarios (registro, login, etc.) y conectarse a una base de datos **PostgreSQL (Supabase)**.

---

## 📁 Estructura del proyecto

```
project-root/
│
├── venv/                  # Entorno virtual de Python (para herramientas auxiliares)
├── wallet/                # Carpeta principal del proyecto Node.js
│   ├── src/
│   │   └── server.ts      # Servidor Express principal
│   ├── prisma/
│   │   └── schema.prisma  # Esquema de base de datos
│   ├── package.json
│   ├── tsconfig.json
│   ├── prisma.config.js
│   ├── index.html         # Interfaz básica de login/registro
│   ├── .env               # Variables de entorno (no se sube al repo)
│   └── .gitignore
```

---

## ⚙️ Requisitos

- **Node.js** ≥ 18
- **npm** ≥ 9
- **PostgreSQL / Supabase**
- (Opcional) Entorno Python en `venv/` para tareas externas

---

## 🚀 Instalación y ejecución

1. **Clonar el repositorio**
   ```bash
   git clone <repo-url>
   cd wallet
   ```

2. **Activar el entorno virtual (opcional)**
   ```bash
   ../venv/Scripts/activate      # En Windows
   source ../venv/bin/activate   # En Linux / macOS
   ```

3. **Instalar dependencias**
   ```bash
   npm install
   ```

4. **Configurar variables de entorno**

   Crea un archivo `.env` dentro de la carpeta `wallet/` con el contenido (usa tus credenciales):

   ```env
   DATABASE_URL="postgresql://usuario:password@host:5432/nombreDB?sslmode=require"
   ```

5. **Ejecutar migraciones de Prisma**
   ```bash
   npx prisma migrate dev
   ```

6. **Iniciar el servidor en modo desarrollo**
   ```bash
   npm run dev
   ```

7. El servidor quedará corriendo por defecto en  
   👉 **http://localhost:3000**

---

## 🧩 Scripts disponibles

| Comando        | Descripción                                |
|----------------|---------------------------------------------|
| `npm run dev`  | Inicia el servidor con `ts-node-dev`        |
| `npx prisma studio` | Abre el panel de administración Prisma  |
| `npm test`     | (Pendiente) Ejecuta pruebas                 |

---

## 🧠 Tecnologías principales

- [Express 5](https://expressjs.com/) – Framework backend
- [Prisma ORM](https://www.prisma.io/) – Gestión de base de datos
- [TypeScript](https://www.typescriptlang.org/) – Tipado estático
- [Supabase](https://supabase.com/) – Base de datos PostgreSQL administrada

---

## 🧱 Configuración TypeScript

El proyecto compila los archivos desde `src/` hacia `dist/`:
```json
{
  "rootDir": "src",
  "outDir": "dist",
  "strict": true
}
```

---

## 🌐 Interfaz HTML incluida

`index.html` contiene un formulario simple para **login** y **registro**, conectado con los endpoints `/login` y `/register` del backend.

---

## 🧰 Archivos clave

- `prisma.config.js`: configuración personalizada del cliente Prisma
- `schema.prisma`: definición del modelo de base de datos
- `server.ts`: servidor Express principal
- `.env`: credenciales de base de datos (excluido del repo con `.gitignore`)

