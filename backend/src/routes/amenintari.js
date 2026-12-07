import { Router } from "express";
import { pool } from "../db.js";
import { parseId, valideazaAmenintare } from "../validation.js";

const router = Router();

// Etapa 10: utilizator demo fix. În Etapa 11 este înlocuit cu id-ul din token.
const DEMO_USER_ID = 1;

// JOIN cu departamente, ca răspunsul să conțină și numele departamentului.
// LEFT JOIN păstrează și amenințările fără departament (departament_nume = null).
const SELECT_AMENINTARE = `
  SELECT a.id, a.titlu, a.remediat, a.severitate, a.sursa, a.departament_id,
         d.nume AS departament_nume, a.created_at
  FROM amenintari a
  LEFT JOIN departamente d ON d.id = a.departament_id
`;

// MariaDB întoarce BOOLEAN ca 0 sau 1; frontendul așteaptă true / false
function mapAmenintare(row) {
  return { ...row, remediat: Boolean(row.remediat) };
}

async function getAmenintare(id, userId) {
  const [rows] = await pool.query(
    `${SELECT_AMENINTARE} WHERE a.id = ? AND a.user_id = ?`,
    [id, userId]
  );
  return rows.length ? mapAmenintare(rows[0]) : null;
}

// Validează :id și încarcă amenințarea, sau răspunde cu 400 / 404
async function loadAmenintare(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return null;
  }
  const amenintare = await getAmenintare(id, DEMO_USER_ID);
  if (!amenintare) {
    res.status(404).json({ error: "Amenințarea nu există" });
    return null;
  }
  return amenintare;
}

// GET /amenintari (întâi cele active, apoi cele remediate; cele mai noi primele)
router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `${SELECT_AMENINTARE} WHERE a.user_id = ?
     ORDER BY a.remediat ASC, a.created_at DESC, a.id DESC`,
    [DEMO_USER_ID]
  );
  res.json(rows.map(mapAmenintare));
});

// GET /amenintari/:id
router.get("/:id", async (req, res) => {
  const amenintare = await loadAmenintare(req, res);
  if (amenintare) res.json(amenintare);
});

// POST /amenintari
router.post("/", async (req, res) => {
  const { erori, date } = valideazaAmenintare(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  // Semnele de întrebare țin datele în afara textului SQL: fără SQL injection
  const [result] = await pool.query(
    `INSERT INTO amenintari (user_id, departament_id, titlu, remediat, severitate, sursa)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [DEMO_USER_ID, date.departament_id, date.titlu, date.remediat, date.severitate, date.sursa]
  );
  // se întoarce rândul citit din bază, cu JOIN, deci și cu numele departamentului
  res.status(201).json(await getAmenintare(result.insertId, DEMO_USER_ID));
});

// PATCH /amenintari/:id (modificare parțială: bifa din listă sau formularul de editare)
router.patch("/:id", async (req, res) => {
  const amenintare = await loadAmenintare(req, res);
  if (!amenintare) return;
  const { erori, date } = valideazaAmenintare(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  // numele coloanelor vin din cheile acceptate de valideazaAmenintare (lista albă),
  // nu din ce trimite clientul; valorile rămân parametri
  const coloane = Object.keys(date);
  if (coloane.length === 0) {
    return res.status(400).json({ error: "Nimic de actualizat" });
  }
  const set = coloane.map((col) => `${col} = ?`).join(", ");
  await pool.query(
    `UPDATE amenintari SET ${set} WHERE id = ? AND user_id = ?`,
    [...coloane.map((col) => date[col]), amenintare.id, DEMO_USER_ID]
  );
  res.json(await getAmenintare(amenintare.id, DEMO_USER_ID));
});

// DELETE /amenintari/:id
router.delete("/:id", async (req, res) => {
  const amenintare = await loadAmenintare(req, res);
  if (!amenintare) return;
  await pool.query("DELETE FROM amenintari WHERE id = ? AND user_id = ?", [
    amenintare.id,
    DEMO_USER_ID,
  ]);
  res.status(204).end();
});

export default router;
