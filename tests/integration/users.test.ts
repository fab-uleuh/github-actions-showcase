import { Pool } from 'pg';

describe('Users Integration Tests', () => {
  let pool: Pool;

  beforeAll(async () => {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL || 'postgresql://testuser:testpass@localhost:5432/testdb',
    });
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `);
  });

  afterAll(async () => {
    await pool.query('DROP TABLE IF EXISTS users');
    await pool.end();
  });

  beforeEach(async () => {
    await pool.query('DELETE FROM users');
  });

  it('insere et recupere un utilisateur', async () => {
    await pool.query("INSERT INTO users (name, email) VALUES ('Alice', 'alice@example.com')");
    const result = await pool.query('SELECT * FROM users WHERE email = $1', ['alice@example.com']);
    expect(result.rows).toHaveLength(1);
    expect(result.rows[0].name).toBe('Alice');
  });

  it('empeche les emails dupliques', async () => {
    await pool.query("INSERT INTO users (name, email) VALUES ('Bob', 'bob@example.com')");
    await expect(
      pool.query("INSERT INTO users (name, email) VALUES ('Bob2', 'bob@example.com')"),
    ).rejects.toThrow();
  });

  it('supporte la pagination', async () => {
    for (let i = 1; i <= 5; i++) {
      await pool.query('INSERT INTO users (name, email) VALUES ($1, $2)', [`User${i}`, `user${i}@example.com`]);
    }
    const result = await pool.query('SELECT * FROM users ORDER BY id LIMIT 3 OFFSET 0');
    expect(result.rows).toHaveLength(3);
  });
});
