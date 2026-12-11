import { Pool, QueryResult, QueryResultRow } from 'pg';

declare global {
  // eslint-disable-next-line no-var
  var __chemEgePgPool: Pool | undefined;
}

function getPool(): Pool {
  if (!global.__chemEgePgPool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error('DATABASE_URL is not configured in environment');
    }
    global.__chemEgePgPool = new Pool({
      connectionString,
      max: 10,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 5_000,
    });
  }
  return global.__chemEgePgPool;
}

export async function dbQuery<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[]
): Promise<QueryResult<T>> {
  const pool = getPool();
  return pool.query<T>(text, params);
}

export async function checkDbHealth(): Promise<{ ok: boolean; pgVersion?: string; error?: string }> {
  try {
    const res = await dbQuery<{ version: string }>('SELECT version()');
    return { ok: true, pgVersion: res.rows[0]?.version };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Database connection error' };
  }
}
