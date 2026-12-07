import mysql from "mysql2/promise";

// Pool-ul refolosește conexiuni deschise, în loc să deschidă una la fiecare cerere
export const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || "cybersecurity",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "cybersecurity",
  charset: "utf8mb4",
  // containerul MariaDB lucrează în UTC; fără această opțiune, created_at
  // ar fi citit ca oră locală (România) și ar apărea decalat cu 2-3 ore
  timezone: "Z",
  waitForConnections: true,
  connectionLimit: 10,
});
