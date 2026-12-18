import { Client } from "pg";

// Abre uma conexão por consulta e a encerra em seguida, para não deixar
// conexões penduradas no banco.
async function query(queryObject) {
  const client = new Client(getClientConfig());

  try {
    await client.connect();
    return await client.query(queryObject);
  } finally {
    await client.end();
  }
}

function getClientConfig() {
  // Bancos hospedados (como o Neon na Vercel) informam uma DATABASE_URL, que
  // tem prioridade sobre as credenciais separadas do banco local.
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      // SSL com validação do certificado do servidor. Se a URL tiver um
      // sslmode, o pg dá prioridade a ele (ex.: sslmode=disable desliga).
      ssl: true,
    };
  }

  // Banco local do Docker (infra/compose.yaml), sem SSL.
  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

const database = { query };

export default database;
