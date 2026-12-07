import "dotenv/config"; // încarcă backend/.env în process.env (primul import!)
import app from "./app.js";
import { pool } from "./db.js";

const PORT = Number(process.env.PORT) || 3001;

// Fără secret, token-urile ar putea fi falsificate: serverul refuză să pornească
// (nu există un secret prestabilit, ușor de ghicit)
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  console.error("JWT_SECRET lipsește sau e prea scurt (minimum 32 de caractere).");
  console.error("Adaugă JWT_SECRET și JWT_EXPIRES_IN în backend/.env (vezi .env.example).");
  process.exit(1);
}

// Verifică legătura cu baza de date înainte de a primi cereri
try {
  await pool.query("SELECT 1");
  console.log("Conectat la MariaDB");
} catch (err) {
  console.error("Nu mă pot conecta la baza de date:", err.message);
  console.error("Rulează docker compose up -d în rădăcina proiectului și verifică backend/.env");
  process.exit(1);
}

app.listen(PORT, () => {
  console.log(`API pornit pe http://localhost:${PORT}`);
});
