import { Router } from "express";
import { pool } from "../db.js";
import { parseId, valideazaAmenintare } from "../validation.js";

const router = Router();

// Regula de proprietate: fiecare interogare filtrează după req.user.id,
// adică după id-ul din token, niciodată după un user_id trimis de client.
// Un user_id din corpul cererii este ignorat: valideazaAmenintare păstrează doar câmpurile cunoscute.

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
  const amenintare = await getAmenintare(id, req.user.id);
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
    [req.user.id]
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
    [req.user.id, date.departament_id, date.titlu, date.remediat, date.severitate, date.sursa]
  );
  // se întoarce rândul citit din bază, cu JOIN, deci și cu numele departamentului
  res.status(201).json(await getAmenintare(result.insertId, req.user.id));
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
    [...coloane.map((col) => date[col]), amenintare.id, req.user.id]
  );
  res.json(await getAmenintare(amenintare.id, req.user.id));
});

// DELETE /amenintari/:id
router.delete("/:id", async (req, res) => {
  const amenintare = await loadAmenintare(req, res);
  if (!amenintare) return;
  await pool.query("DELETE FROM amenintari WHERE id = ? AND user_id = ?", [
    amenintare.id,
    req.user.id,
  ]);
  res.status(204).end();
});

export default router;
