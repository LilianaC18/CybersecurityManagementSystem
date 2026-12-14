import "dotenv/config"; // încarcă backend/.env când există (dezvoltare locală); în Docker valorile vin de la compose
import app from "./app.js";
import { pool } from "./db.js";

const PORT = Number(process.env.PORT) || 3001;

// Fără secret, token-urile ar putea fi falsificate: serverul refuză să pornească
// (nu există un secret prestabilit, ușor de ghicit)
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  console.error("JWT_SECRET lipsește sau e prea scurt (minimum 32 de caractere).");
  console.error("Local: adaugă JWT_SECRET în backend/.env. Docker: în .env din rădăcină (vezi .env.example).");
  process.exit(1);
}

// Etapa 12: în Docker, baza poate avea nevoie de câteva secunde în plus
// la prima pornire, deci se reîncearcă legătura în loc de oprire la prima eroare
async function asteaptaDb(incercari = 10, pauzaMs = 3000) {
  for (let i = 1; i <= incercari; i++) {
    try {
      await pool.query("SELECT 1");
      console.log("Conectat la MariaDB");
      return;
    } catch (err) {
      console.log(`Baza de date indisponibilă (${i}/${incercari}): ${err.message}`);
      await new Promise((r) => setTimeout(r, pauzaMs));
    }
  }
  console.error("Nu mă pot conecta la baza de date.");
  console.error("Verifică docker compose ps și valorile DB_* (backend/.env local, .env în Docker).");
  process.exit(1);
}

await asteaptaDb();

app.listen(PORT, () => {
  console.log(`API pornit pe portul ${PORT}`);
});
