import express from "express";
import cors from "cors";
import amenintariRouter from "./routes/amenintari.js";
import departamenteRouter from "./routes/departamente.js";
import authRouter from "./routes/auth.js";
import { requireAuth } from "./middleware/auth.js";

const app = express();

// CORS: browserul blochează cererile de pe :5173 către :3001
// dacă serverul nu spune explicit că le permite
app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:5173" }));

// Transformă corpul JSON al cererii în req.body
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Etapa 11: înregistrare, autentificare, utilizatorul curent (publice, cu excepția /auth/me)
app.use("/auth", authRouter);

// Resursa proprie (din tw.json): /amenintari
// Tot ce e sub /amenintari cere un token valid; requireAuth pune req.user
app.use("/amenintari", requireAuth, amenintariRouter);
// A doua tabelă (cheia "categories" din tw.json): /departamente
app.use("/departamente", departamenteRouter);

// Rută necunoscută
app.use((req, res) => {
  res.status(404).json({ error: "Ruta nu există" });
});

// Tratare centralizată a erorilor (Express 5 trimite aici și erorile async)
app.use((err, req, res, next) => {
  // JSON stricat în corpul cererii: este greșeala clientului, nu a serverului
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Corpul cererii nu este JSON valid" });
  }
  // Cheie străină invalidă: departament_id care nu există în tabela departamente
  if (err.code === "ER_NO_REFERENCED_ROW_2") {
    return res.status(400).json({ error: "Departamentul nu există" });
  }
  // Baza de date s-a oprit după pornirea serverului
  if (err.code === "ECONNREFUSED") {
    return res.status(503).json({ error: "Baza de date nu răspunde" });
  }
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ error: status === 500 ? "Eroare internă" : err.message });
});

export default app;
