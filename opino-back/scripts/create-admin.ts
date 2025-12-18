import * as bcrypt from 'bcrypt';
import 'dotenv/config';

const { Pool } = require('pg');

async function createAdmin() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });

  try {
    console.log('🌱 Creating admin user...');

    const hashedPassword = await bcrypt.hash('admin123', 10);

    const result = await pool.query(`
      INSERT INTO "Admin" (id, email, password, "createdAt", "updatedAt")
      VALUES (gen_random_uuid(), $1, $2, NOW(), NOW())
      ON CONFLICT (email) DO NOTHING
      RETURNING email
    `, ['admin@opino.com', hashedPassword]);

    if (result.rowCount > 0) {
      console.log('✅ Admin créé avec succès !');
      console.log('📧 Email: admin@opino.com');
      console.log('🔑 Mot de passe: admin123');
      console.log('⚠️  Pensez à changer ce mot de passe en production !');
    } else {
      console.log('ℹ️  Admin existe déjà');
    }
  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await pool.end();
  }
}

createAdmin();
