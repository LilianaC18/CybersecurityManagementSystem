// Toate cererile HTTP stau aici; componentele nu apelează fetch direct.
// Resursa proprie: "amenintari" (din tw.json), servită de API-ul Express din backend/.
export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

// Etapa 11: token-ul JWT stă în localStorage, pentru simplitate.
// Compromis: orice script care rulează în pagină îl poate citi (XSS);
// aplicațiile reale preferă un cookie httpOnly.
const TOKEN_KEY = "cybersecurity_token";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

// AuthProvider înregistrează aici o funcție de ieșire din cont, pentru 401
let onUnauthorized = () => {};
export function setUnauthorizedHandler(fn) {
  onUnauthorized = fn;
}

// Funcție comună: trimite JSON (cu token-ul, dacă există)
// și aruncă eroare dacă răspunsul nu este 2xx
async function request(path, options = {}) {
  const token = getToken();
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  if (!res.ok) {
    // API-ul propriu răspunde cu { error: "..." }
    const body = await res.json().catch(() => ({}));
    // Token expirat sau invalid pe o rută protejată: ieșire din cont
    if (res.status === 401 && token && !path.startsWith("/auth/")) {
      onUnauthorized();
    }
    const err = new Error(body.error || `Eroare server: ${res.status}`);
    err.status = res.status; // pagina de detaliu deosebește 404 de alte erori
    throw err;
  }
  // 204 No Content nu are corp
  return res.status === 204 ? null : res.json();
}

// Etapa 11: autentificare. Câmpurile (nume, email, parola) sunt cele din ghid.
export function login(email, parola) {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, parola }),
  });
}

export function register(nume, email, parola) {
  return request("/auth/register", {
    method: "POST",
    body: JSON.stringify({ nume, email, parola }),
  });
}

export function fetchMe() {
  return request("/auth/me");
}

// Amenințări: toate cer token (rută protejată pe server)
export function fetchAmenintari() {
  return request("/amenintari");
}

// Etapa 8: un singur element, pentru pagina de detaliu
export function fetchAmenintare(id) {
  return request(`/amenintari/${id}`);
}

export function createAmenintare(amenintare) {
  return request("/amenintari", {
    method: "POST",
    body: JSON.stringify(amenintare),
  });
}

export function updateAmenintare(id, changes) {
  return request(`/amenintari/${id}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

export function deleteAmenintare(id) {
  return request(`/amenintari/${id}`, { method: "DELETE" });
}

// Etapa 10: lista departamentelor (a doua tabelă), pentru select-ul din formular
export function fetchDepartamente() {
  return request("/departamente");
}
