import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ThreatForm from "../components/ThreatForm.jsx";
import {
  deleteAmenintare,
  fetchAmenintare,
  fetchDepartamente,
  updateAmenintare,
} from "../api.js";
import { codIncident, formatData, gasesteSeveritate } from "../constants.js";
import styles from "./AmenintareDetaliuPage.module.css";

// Data limită de remediere: momentul detecției + termenul severității
function termenLimita(amenintare, severitate) {
  if (!severitate || !amenintare.created_at) return null;
  const detectie = new Date(amenintare.created_at);
  return new Date(detectie.getTime() + severitate.ore * 60 * 60 * 1000);
}

// Pagina unei singure amenințări: /amenintari/:id
// Două moduri, alese de state-ul editare: afișare (cu Editează / Șterge) sau formular.
export default function AmenintareDetaliuPage() {
  const { id } = useParams(); // text din URL, de exemplu "3"
  const navigate = useNavigate();
  const [amenintare, setAmenintare] = useState(null);
  const [departamente, setDepartamente] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // eroarea de încărcare (obiect, cu status)
  const [eroareStergere, setEroareStergere] = useState("");
  const [editare, setEditare] = useState(false);

  // Se reîncarcă dacă se schimbă id-ul din adresă; amenințarea și departamentele, în paralel
  useEffect(() => {
    let ignore = false;

    Promise.all([fetchAmenintare(id), fetchDepartamente()])
      .then(([dateAmenintare, dateDepartamente]) => {
        if (!ignore) {
          setAmenintare(dateAmenintare);
          setDepartamente(dateDepartamente);
          setError(null); // o eroare de la un id anterior nu mai este valabilă
        }
      })
      .catch((err) => {
        if (!ignore) setError(err);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  // „Modifică” din CRUD: PATCH, apoi pe ecran ajunge ce a întors serverul.
  // Fără try: o eroare ajunge înapoi în formular, care o afișează și păstrează datele.
  async function handleSave(modificari) {
    const actualizata = await updateAmenintare(amenintare.id, modificari);
    setAmenintare(actualizata);
    setEditare(false);
  }

  async function handleDelete() {
    if (!window.confirm(`Ștergi amenințarea „${amenintare.titlu}”?`)) return;
    try {
      await deleteAmenintare(amenintare.id);
      navigate("/"); // pagina acestei amenințări nu mai există: înapoi la listă
    } catch (err) {
      setEroareStergere(`Nu am putut șterge amenințarea: ${err.message}`);
    }
  }

  if (loading) {
    return (
      <p className="info" data-testid="loading">
        Se încarcă amenințarea...
      </p>
    );
  }

  if (error) {
    return (
      <section className={`panel ${styles.box}`}>
        <p className="error" role="alert" data-testid="error">
          {/* la 404, mesajul vine de la server: { error: "Amenințarea nu există" } */}
          {error.status === 404
            ? `${error.message} (id ${id}).`
            : `Amenințarea nu a putut fi încărcată: ${error.message}`}
        </p>
        <Link to="/" className={styles.back}>
          &larr; Înapoi la listă
        </Link>
      </section>
    );
  }

  const severitate = gasesteSeveritate(amenintare.severitate);
  const clasa = amenintare.severitate.toLowerCase();
  const limita = termenLimita(amenintare, severitate);
  const depasit = !amenintare.remediat && limita && limita < new Date();

  return (
    <section
      className={`panel ${styles.box} ${styles.detail} ${styles[clasa] ?? ""}`}
      data-testid="detail"
    >
      <Link to="/" className={styles.back}>
        &larr; Înapoi la listă
      </Link>

      <span className={styles.code}>{codIncident(amenintare.id)}</span>

      {editare ? (
        <>
          <h2 className={styles.title}>Editează amenințarea</h2>
          {/* același formular ca la adăugare, pornit cu valorile amenințării */}
          <ThreatForm
            departamente={departamente}
            initial={amenintare}
            onSubmit={handleSave}
            submitLabel="Salvează modificările"
            resetDupaSalvare={false}
            arataStatus
          />
          <button
            type="button"
            className={styles.cancel}
            onClick={() => setEditare(false)}
          >
            Renunță
          </button>
        </>
      ) : (
        <>
          <h2
            className={amenintare.remediat ? `${styles.title} ${styles.done}` : styles.title}
            data-testid="detail-title"
          >
            {amenintare.titlu}
          </h2>

          <dl className={styles.fields}>
            <dt>Severitate</dt>
            <dd>
              <span className={`badge badge-${clasa}`}>
                {severitate?.label ?? amenintare.severitate}
              </span>
              {severitate && <span className={styles.muted}>{severitate.cvss}</span>}
            </dd>

            <dt>Status</dt>
            <dd>
              {amenintare.remediat ? (
                <span className="status status-resolved">✓ Remediat</span>
              ) : (
                <span className="status status-active">
                  <span className="dot-indicator"></span>Activ
                </span>
              )}
            </dd>

            <dt>Departament</dt>
            <dd>
              {/* numele vine prin LEFT JOIN; null înseamnă amenințare nealocată */}
              {amenintare.departament_nume ?? (
                <span className={styles.muted}>nealocat</span>
              )}
            </dd>

            <dt>Sursa detecției</dt>
            <dd>{amenintare.sursa || <span className={styles.muted}>nespecificată</span>}</dd>

            <dt>Detectat la</dt>
            <dd>{formatData(amenintare.created_at)}</dd>

            <dt>Termen țintă de remediere</dt>
            <dd>
              {severitate ? severitate.termen : "-"}
              {limita && (
                <span className={depasit ? styles.overdue : styles.muted}>
                  {amenintare.remediat
                    ? "amenințarea este remediată"
                    : `${depasit ? "depășit, era" : "până la"} ${formatData(limita)}`}
                </span>
              )}
            </dd>

            <dt>ID în baza de date</dt>
            <dd className={styles.mono}>{amenintare.id}</dd>
          </dl>

          {eroareStergere && (
            <p className="error" role="alert" data-testid="error">
              {eroareStergere}
            </p>
          )}

          <div className={styles.actions}>
            <button
              type="button"
              className="btn"
              onClick={() => setEditare(true)}
              data-testid="detail-edit"
            >
              Editează
            </button>
            <button
              type="button"
              className={`btn-danger ${styles.delete}`}
              onClick={handleDelete}
              data-testid="detail-delete"
            >
              Șterge
            </button>
          </div>
        </>
      )}
    </section>
  );
}
