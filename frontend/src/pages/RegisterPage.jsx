import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import styles from "./AuthForm.module.css";

// Aceleași limite ca pe server (backend/src/routes/auth.js)
const PAROLA_MIN = 8;
const NUME_MAX = 100;

export default function RegisterPage() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [nume, setNume] = useState("");
  const [email, setEmail] = useState("");
  const [parola, setParola] = useState("");
  const [confirmare, setConfirmare] = useState("");
  const [eroare, setEroare] = useState("");
  const [trimite, setTrimite] = useState(false);

  if (user) return <Navigate to="/" replace />;

  function valideaza() {
    if (!nume.trim()) return "Numele este obligatoriu.";
    if (nume.trim().length > NUME_MAX) return `Numele are maximum ${NUME_MAX} de caractere.`;
    if (!email.includes("@")) return "Email invalid.";
    if (parola.length < PAROLA_MIN) {
      return `Parola trebuie să aibă minimum ${PAROLA_MIN} caractere.`;
    }
    if (parola !== confirmare) return "Parolele nu coincid.";
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const mesaj = valideaza();
    if (mesaj) {
      setEroare(mesaj);
      return;
    }
    setTrimite(true);
    try {
      await register(nume.trim(), email, parola);
      navigate("/", { replace: true });
    } catch (err) {
      // de exemplu 409: „Există deja un cont cu acest email”
      setEroare(err.message);
    } finally {
      setTrimite(false);
    }
  }

  return (
    <section className={`panel ${styles.wrap}`}>
      <div className="panel-header">
        <div className="panel-icon">+</div>
        <h2>Cont nou</h2>
      </div>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <label>
          Nume
          <input
            type="text"
            value={nume}
            onChange={(e) => setNume(e.target.value)}
            autoComplete="name"
            data-testid="register-nume"
          />
        </label>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            data-testid="register-email"
          />
        </label>
        <label>
          Parolă
          <input
            type="password"
            value={parola}
            onChange={(e) => setParola(e.target.value)}
            autoComplete="new-password"
            data-testid="register-password"
          />
        </label>
        <label>
          Confirmă parola
          <input
            type="password"
            value={confirmare}
            onChange={(e) => setConfirmare(e.target.value)}
            autoComplete="new-password"
            data-testid="register-confirm"
          />
        </label>
        {eroare && (
          <p className="error" role="alert" data-testid="register-error">
            {eroare}
          </p>
        )}
        <button
          type="submit"
          className={`btn ${styles.submit}`}
          disabled={trimite}
          data-testid="register-submit"
        >
          {trimite ? "Se creează..." : "Creează cont"}
        </button>
      </form>
      <p className={styles.alt}>
        Ai deja cont? <Link to="/login">Autentifică-te</Link>
      </p>
    </section>
  );
}
