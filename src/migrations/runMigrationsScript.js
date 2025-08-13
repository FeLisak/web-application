const fs = require("fs");
const path = require("path");
const { Pool } = require("pg");
require("dotenv").config();

const envArg = process.argv[2] || "development";
const folder = path.join(__dirname, envArg);

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
  ssl: {
    rejectUnauthorized: false,
  },
});

(async () => {
  try {
    const files = fs
      .readdirSync(folder)
      .filter((file) => file.endsWith(".js"))
      .sort();

    for (const file of files) {
      const migration = require(path.join(folder, file));
      console.log(file);
      await migration(pool);
    }

    console.log(`🟢 As migrations de "${envArg}" executadas com sucesso`);
    await pool.end();
  } catch (err) {
    console.error("🔴 Erro ao executar migrações:", err);
    process.exit(1);
  }
})();
