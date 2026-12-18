import database from "../../../../infra/database";

export async function GET() {
  const updatedAt = new Date().toISOString();

  // Uma única consulta (e conexão): assim a própria conexão do status é a
  // única contada em opened_connections quando não há outras abertas.
  const result = await database.query(`
    SELECT
      current_setting('server_version') AS version,
      current_setting('max_connections')::int AS max_connections,
      (
        SELECT count(*)::int
        FROM pg_stat_activity
        WHERE datname = current_database()
      ) AS opened_connections;
  `);
  const { version, max_connections, opened_connections } = result.rows[0];

  return Response.json({
    updated_at: updatedAt,
    dependencies: {
      database: {
        version,
        max_connections,
        opened_connections,
      },
    },
  });
}
