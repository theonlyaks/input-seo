var Pool = require('pg-pool');

var pool = new Pool({
  user: process.env.PGUSER || 'postgres',
  host: process.env.PGHOST || 'localhost',
  database: process.env.PGDATABASE || 'seller',
  password: process.env.PGPASSWORD || '',
  port: parseInt(process.env.PGPORT || '5432', 10),
  max: 20,
  idleTimeoutMillis: 1000,
  connectionTimeoutMillis: 1000000,
  maxUses: 7500
});

module.exports = pool;
