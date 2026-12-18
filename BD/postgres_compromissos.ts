import { Pool } from "pg";

// Carrega o arquivo .env local (se existir). Veja .env.example.
try {
    process.loadEnvFile(".env");
} catch {
    // Sem .env: usa as variáveis já definidas no ambiente.
}

// Credenciais vêm de variáveis de ambiente, nunca do código.
export const db = new Pool({
    user: process.env.PGUSER ?? "postgres",
    host: process.env.PGHOST ?? "localhost",
    database: process.env.PGDATABASE ?? "Compromissos",
    password: process.env.PGPASSWORD,
    port: Number(process.env.PGPORT ?? 5432)
});
